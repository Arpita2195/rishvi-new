import 'server-only'

export interface Mail {
  subject: string
  text: string
  /** The visitor's address, so that "Reply" in the mailbox goes to them. */
  replyTo: { email: string; name?: string }
  /** `content` is the file in base64. */
  attachment?: { name: string; content: string }
}

/** From the environment only; README.md says what to set. */
function mailSettings() {
  const { BREVO_API_KEY: key, CONTACT_FROM_EMAIL: from, CONTACT_TO_EMAIL: to } = process.env
  return key && from && to ? { key, from, to } : null
}

/** One line, so that nothing a visitor types can become a header of its own. */
const oneLine = (value: string, longest: number) => value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, longest)

/** The same text for mail programs that show HTML. What a visitor typed stays text and never becomes markup. */
function asHtml(text: string): string {
  const safe = text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
  return `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5">${safe.replace(/\r\n|\r|\n/g, '<br>')}</div>`
}

/** Brevo's short name for a problem, such as "unauthorized". Its longer message could repeat what a visitor wrote. */
async function errorCode(response: Response): Promise<string> {
  const answer: unknown = await response.json().catch(() => null)
  const code = typeof answer === 'object' && answer !== null && 'code' in answer ? answer.code : null
  return typeof code === 'string' && /^\w{1,40}$/.test(code) ? code : 'no code'
}

/**
 * Sends a mail to the company through Brevo and says whether it was accepted. Another mail service only needs
 * a change in this file. What a visitor wrote is never logged.
 */
export async function deliver({ subject, text, replyTo, attachment }: Mail): Promise<boolean> {
  const settings = mailSettings()
  if (!settings) {
    console.error('Form mail not sent: a setting is missing (README.md)')
    return false
  }
  const name = oneLine(replyTo.name ?? '', 70)
  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': settings.key, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        sender: { email: settings.from, name: 'Rishvi website' },
        to: [{ email: settings.to }],
        replyTo: { email: replyTo.email, ...(name && { name }) },
        subject: oneLine(subject, 200),
        textContent: text,
        htmlContent: asHtml(text),
        ...(attachment && { attachment: [attachment] }),
      }),
      signal: AbortSignal.timeout(attachment ? 25_000 : 9000),
    })
    if (!response.ok) console.error(`Form mail not sent: Brevo answered ${response.status} (${await errorCode(response)})`)
    return response.ok
  } catch (error) {
    console.error('Form mail not sent:', error instanceof Error ? error.name : 'unknown error')
    return false
  }
}
