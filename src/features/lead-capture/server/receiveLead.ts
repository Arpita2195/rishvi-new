import 'server-only'
import type { RoutePath } from '@/shared/config/routes'
import type { Checked, LeadErrors } from '../lead.schema'
import { deliver, type Mail } from './deliver'
import { looksAutomatic, readFields, sameOrigin, tooMany } from './guard'

export type LeadAnswer = { status: 'sent' } | { status: 'invalid'; errors: LeadErrors } | { status: 'failed' }

interface LeadKind<Lead> {
  check: (values: unknown) => Checked<Lead> | Promise<Checked<Lead>>
  toMail: (lead: Lead) => Mail | Promise<Mail>
  /** The page with the form; its result pages are below it. */
  page: RoutePath
  /** For a form with a file: how large the file may be, in bytes. */
  maxUpload?: number
}

/** The text of a mail: a line for each field, and the message under them. */
export const mailText = (fields: readonly (readonly [label: string, value: string])[], message: string) =>
  [...fields.map(([label, value]) => `${label}: ${value || '-'}`), '', 'Message:', message || '-'].join('\n')

/**
 * Takes what one kind of form sends. Without JavaScript the visitor goes on to a result page.
 * What a visitor wrote is never logged.
 */
export function receiveLead<Lead>({ check, toMail, page, maxUpload }: LeadKind<Lead>) {
  async function receive(request: Request): Promise<[code: number, answer: LeadAnswer]> {
    if (!sameOrigin(request)) return [403, { status: 'failed' }]
    const fields = await readFields(request, maxUpload)
    if (!fields) return [400, { status: 'failed' }]
    if (looksAutomatic(fields)) return [400, { status: 'failed' }]
    const checked = await check(fields)
    if ('errors' in checked) return [422, { status: 'invalid', errors: checked.errors }]
    if (tooMany(request)) return [429, { status: 'failed' }]
    return (await deliver(await toMail(checked.lead))) ? [200, { status: 'sent' }] : [502, { status: 'failed' }]
  }

  return async (request: Request): Promise<Response> => {
    const [code, answer] = await receive(request)
    if (request.headers.get('accept')?.includes('text/html')) {
      const result = answer.status === 'sent' ? 'sent' : 'not-sent'
      return new Response(null, { status: 303, headers: { Location: `${page}${result}/` } })
    }
    return Response.json(answer, { status: code, headers: { 'Cache-Control': 'no-store' } })
  }
}
