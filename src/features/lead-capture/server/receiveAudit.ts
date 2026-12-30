import 'server-only'
import { routes } from '@/shared/config/routes'
import { checkAudit } from '../audit.schema'
import { auditText } from '../data/audit'
import { leadText } from '../data/lead'
import { mailText, receiveLead } from './receiveLead'

export const receiveAudit = receiveLead({
  check: checkAudit,
  page: routes.linnworksEfficiencyAudit,
  toMail: ({ name, email, phone, company, service, message }) => ({
    subject: `Linnworks Efficiency Audit request: ${service}${name && ` from ${name}`}`,
    replyTo: { email, name },
    text: mailText(
      [
        [leadText.name, name],
        [leadText.email, email],
        [leadText.phone, phone],
        [auditText.company, company],
        [auditText.service, service],
      ],
      message,
    ),
  }),
})
