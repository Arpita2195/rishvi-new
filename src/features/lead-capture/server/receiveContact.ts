import 'server-only'
import { routes } from '@/shared/config/routes'
import { checkContact, type ContactErrors, type ContactLead } from '../contact.schema'
import { contactText } from '../data/contact'
import { deliver } from './deliver'
import { looksAutomatic, readFields, sameOrigin, tooMany } from './guard'

export type ContactAnswer = { status: 'sent' } | { status: 'invalid'; errors: ContactErrors } | { status: 'failed' }

const toMail = ({ name, email, phone, service, message }: ContactLead) => ({
  subject: `Website message: ${service}${name && ` from ${name}`}`,
  replyTo: email,
  text: [
    `${contactText.name}: ${name || '-'}`,
    `${contactText.email}: ${email}`,
    `${contactText.phone}: ${phone}`,
    `${contactText.service}: ${service}`,
    '',
    `${contactText.message}:`,
    message || '-',
  ].join('\n'),
})

async function receive(request: Request): Promise<[code: number, answer: ContactAnswer]> {
  if (!sameOrigin(request)) return [403, { status: 'failed' }]
  const fields = await readFields(request)
  if (!fields) return [400, { status: 'failed' }]
  if (looksAutomatic(fields)) return [400, { status: 'failed' }]
  const checked = checkContact(fields)
  if ('errors' in checked) return [422, { status: 'invalid', errors: checked.errors }]
  if (tooMany(request)) return [429, { status: 'failed' }]
  return (await deliver(toMail(checked.lead))) ? [200, { status: 'sent' }] : [502, { status: 'failed' }]
}

/** Takes a message from the contact form. Without JavaScript the visitor goes on to a result page. */
export async function receiveContact(request: Request): Promise<Response> {
  const [code, answer] = await receive(request)
  if (request.headers.get('accept')?.includes('text/html')) {
    const result = answer.status === 'sent' ? 'sent' : 'not-sent'
    return new Response(null, { status: 303, headers: { Location: `${routes.contactUs}${result}/` } })
  }
  return Response.json(answer, { status: code, headers: { 'Cache-Control': 'no-store' } })
}
