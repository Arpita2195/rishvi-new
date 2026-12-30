import 'server-only'
import { routes } from '@/shared/config/routes'
import { checkCareer } from '../career.schema'
import { careerText, cvMaxBytes } from '../data/career'
import { leadText } from '../data/lead'
import { asAttachment, isRealCv } from './cv'
import { mailText, receiveLead } from './receiveLead'

export const receiveCareer = receiveLead({
  check: async values => {
    const checked = checkCareer(values)
    if ('errors' in checked || (await isRealCv(checked.lead.cv))) return checked
    return { errors: { cv: careerText.cvWrongType } }
  },
  page: routes.career,
  maxUpload: cvMaxBytes,
  toMail: async ({ name, email, phone, message, cv }) => {
    const attachment = await asAttachment(cv)
    return {
      subject: `Job application from ${name}`,
      replyTo: { email, name },
      text: mailText(
        [
          [leadText.name, name],
          [leadText.email, email],
          [leadText.phone, phone],
          [careerText.cv, attachment.name],
        ],
        message,
      ),
      attachment,
    }
  },
})
