/** The words that every form shares; each form adds its own (contact.ts, audit.ts). */
export const leadText = {
  name: 'Name',
  email: 'Email',
  phone: 'Phone Number',
  message: 'Message',
  sending: 'Sending…',
  privacyBefore: 'How we handle your details is described in our',
  privacyLink: 'Privacy Policy',
  failedText: 'What you typed is still here, so you can try again. You can also contact us directly:',
  /** On the page shown without JavaScript, where the form is one step back. */
  failedBack: 'Please go back in your browser, check the form and try again. You can also contact us directly:',
}

/** What a form says about itself. */
export interface LeadText {
  button: string
  sentHeading: string
  sentText: string
  failedHeading: string
}
