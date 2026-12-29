import { z } from 'zod'
import { contactServices } from './data/contact'
import { checkWith, leadFields } from './lead.schema'

const contactSchema = z.object({ ...leadFields, service: z.enum(contactServices, 'Please choose a service.') })

export type ContactLead = z.infer<typeof contactSchema>

export const checkContact = checkWith(contactSchema)
