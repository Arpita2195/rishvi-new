import { auditTopics } from '@/shared/config/auditTopics'
import type { LeadText } from './lead'

export { auditTopics }

export const auditEndpoint = '/api/audit/'

/** The fields of the audit form, as on rishvi.co.uk/linnworks-efficiency-audit/ */
export const auditText = {
  company: 'Company',
  service: 'What Do You Need Help With?',
  chooseService: 'Please choose',
  button: 'Request My Free Audit',
  sentHeading: 'Request sent',
  sentText: 'Thank you. We have received your request.',
  failedHeading: 'Your request was not sent',
} satisfies LeadText & Record<string, string>
