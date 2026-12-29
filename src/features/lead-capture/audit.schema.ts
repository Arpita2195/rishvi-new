import { z } from 'zod'
import { auditTopics } from './data/audit'
import { checkWith, leadFields } from './lead.schema'

const auditSchema = z.object({
  ...leadFields,
  company: z.string().trim().max(150, 'Please use no more than 150 characters.'),
  service: z.enum(auditTopics, 'Please choose what you need help with.'),
})

export type AuditLead = z.infer<typeof auditSchema>

export const checkAudit = checkWith(auditSchema)
