import { z } from 'zod'

/** The rules of the fields that every form has. The browser and the server both use them. */
export const leadFields = {
  name: z.string().trim().max(100, 'Please use no more than 100 characters.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .max(200, 'Please use no more than 200 characters.')
    .pipe(z.email('Please enter a valid email address, for example name@company.com.')),
  phone: z
    .string()
    .trim()
    .min(1, 'Please enter your phone number.')
    .max(30, 'Please use no more than 30 characters.')
    // Any country and way of writing: +44 20 8050 3432, (020) 8050-3432
    .refine(value => /^[+\d\s()./-]*$/.test(value) && /^(\D*\d){7,15}\D*$/.test(value), {
      error: 'Please enter a valid phone number, for example +44 20 7946 0000.',
      when: ({ value }) => typeof value === 'string' && value.trim() !== '',
    }),
  message: z.string().trim().max(5000, 'Please use no more than 5,000 characters.'),
}

/** For each wrong field the first thing to change. */
export type LeadErrors = Partial<Record<string, string>>
export type Checked<Lead> = { lead: Lead } | { errors: LeadErrors }

/** Makes the check of a form from its rules. */
export const checkWith =
  <Lead>(schema: z.ZodType<Lead>) =>
  (values: unknown): Checked<Lead> => {
    const result = schema.safeParse(values)
    if (result.success) return { lead: result.data }
    const errors: LeadErrors = {}
    for (const { path, message } of result.error.issues) errors[String(path[0])] ??= message
    return { errors }
  }
