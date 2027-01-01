import type { LeadText } from './lead'

/** The fields of the contact form, as on rishvi.co.uk/contact-us/ */
export const contactServices = [
  'Linnworks',
  'Odoo ERP',
  'E-invoicing',
  'Website Development',
  'Software Development',
  'Digital Marketing',
  'Virtual Services',
  'Multichannel Solutions',
] as const

export const contactEndpoint = '/api/contact/'

export const contactText = {
  service: 'Services',
  chooseService: 'Choose Services',
  button: 'Send Message',
  sentHeading: 'Message sent',
  sentText: 'Thank you. We have received your message.',
  failedHeading: 'Your message was not sent',
} satisfies LeadText & Record<string, string>
