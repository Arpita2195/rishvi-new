import 'server-only'

export interface Mail {
  subject: string
  text: string
  /** The visitor's address, so that "Reply" in the mailbox goes to them. */
  replyTo: string
}

/** From the environment only; README.md says what to set. */
function mailSettings() {
  const { RESEND_API_KEY: key, CONTACT_FROM_EMAIL: from, CONTACT_TO_EMAIL: to } = process.env
  return key && from && to ? { key, from, to } : null
}

export const canDeliver = () => mailSettings() !== null

/**
 * Sends a mail to the company and says whether it was accepted. Another mail service only needs
 * a change in this file. What a visitor wrote is never logged.
 */
export async function deliver({ subject, text, replyTo }: Mail): Promise<boolean> {
  const settings = mailSettings()
  if (!settings) {
    console.error('Form mail not sent: a setting is missing (README.md)')
    return false
  }
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${settings.key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: settings.from,
        to: [settings.to],
        reply_to: replyTo,
        // One line, so that nothing a visitor types can become a header of its own
        subject: subject.replace(/[\r\n\t]+/g, ' ').slice(0, 200),
        text,
      }),
      signal: AbortSignal.timeout(9000),
    })
    if (!response.ok) console.error(`Form mail not sent: the mail service answered ${response.status}`)
    return response.ok
  } catch (error) {
    console.error('Form mail not sent:', error instanceof Error ? error.name : 'unknown error')
    return false
  }
}
