import { z } from 'zod'
import { contactServices } from './data/contact'

/** The rules of the contact form. The browser and the server both use them. */
export const contactSchema = z.object({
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
  service: z.enum(contactServices, 'Please choose a service.'),
  message: z.string().trim().max(5000, 'Please use no more than 5,000 characters.'),
})

export type ContactLead = z.infer<typeof contactSchema>
export type ContactField = keyof ContactLead
export type ContactErrors = Partial<Record<ContactField, string>>

/** Checks a filled-in form; for each wrong field the first thing to change. */
export function checkContact(values: unknown): { lead: ContactLead } | { errors: ContactErrors } {
  const result = contactSchema.safeParse(values)
  if (result.success) return { lead: result.data }
  const errors: ContactErrors = {}
  for (const { path, message } of result.error.issues) errors[path[0] as ContactField] ??= message
  return { errors }
}
