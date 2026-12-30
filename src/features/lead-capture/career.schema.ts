import { z } from 'zod'
import { careerText, cvEndings, cvMaxBytes } from './data/career'
import { checkWith, leadFields } from './lead.schema'

const careerSchema = z.object({
  ...leadFields,
  name: leadFields.name.min(1, 'Please enter your name.'),
  // An empty file field still gives a file, without a name or content. The server also looks inside (server/cv.ts)
  cv: z
    .custom<File>(value => value instanceof File && value.size > 0, { error: 'Please attach your CV.', abort: true })
    .refine(({ name }) => cvEndings.some(ending => name.toLowerCase().endsWith(ending)), careerText.cvWrongType)
    .refine(({ size }) => size <= cvMaxBytes, 'Please choose a file of no more than 4 MB.'),
})

export type CareerLead = z.infer<typeof careerSchema>

export const checkCareer = checkWith(careerSchema)
