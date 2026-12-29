/** The fields of the contact form, as on rishvi.co.uk/contact-us/ */
export const contactServices = [
  'Software Development',
  'Digital Marketing',
  'Virtual Services',
  'Multichannel Solutions',
] as const

export const contactEndpoint = '/api/contact/'

export const contactText = {
  name: 'Name',
  email: 'Email',
  phone: 'Phone Number',
  service: 'Services',
  chooseService: 'Choose Services',
  message: 'Message',
  button: 'Send Message',
  sending: 'Sending…',
  privacyBefore: 'How we handle your details is described in our',
  privacyLink: 'Privacy Policy',
  sentHeading: 'Message sent',
  sentText: 'Thank you. We have received your message.',
  failedHeading: 'Your message was not sent',
  failedText: 'What you typed is still here, so you can try again. You can also contact us directly:',
  /** On the page shown without JavaScript, where the form is one step back. */
  failedBack: 'Please go back in your browser, check the form and try again. You can also contact us directly:',
}
