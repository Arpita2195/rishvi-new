import type { LeadText } from './lead'

export const careerEndpoint = '/api/career/'

/** Vercel refuses requests above 4.5 MB, and the other fields need some room too. */
export const cvMaxBytes = 4 * 1024 * 1024
export const cvEndings = ['.pdf', '.doc', '.docx'] as const

/** The fields of the application form, as on rishvi.co.uk/career/ */
export const careerText = {
  cv: 'CV',
  cvHint: 'PDF, DOC or DOCX, up to 4 MB',
  cvWrongType: 'Please choose a PDF, DOC or DOCX file.',
  button: 'Send Message',
  sentHeading: 'Application sent',
  sentText: 'Thank you. We have received your application.',
  failedHeading: 'Your application was not sent',
} satisfies LeadText & Record<string, string>
