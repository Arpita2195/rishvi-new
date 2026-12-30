import 'server-only'
import { routes } from '@/shared/config/routes'
import { checkContact } from '../contact.schema'
import { contactText } from '../data/contact'
import { leadText } from '../data/lead'
import { mailText, receiveLead } from './receiveLead'

export const receiveContact = receiveLead({
  check: checkContact,
  page: routes.contactUs,
  toMail: ({ name, email, phone, service, message }) => ({
    subject: `Website message: ${service}${name && ` from ${name}`}`,
    replyTo: { email, name },
    text: mailText(
      [
        [leadText.name, name],
        [leadText.email, email],
        [leadText.phone, phone],
        [contactText.service, service],
      ],
      message,
    ),
  }),
})
