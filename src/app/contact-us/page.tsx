import type { Metadata } from 'next'
import { ContactUsPage } from '@/features/contact-us'
import { ContactForm, formsReady } from '@/features/lead-capture'

export const metadata: Metadata = {
  title: 'Contact Rishvi Ltd | Linnworks Experts & Support',
  description:
    'Contact Rishvi Ltd, a Linnworks Certified Partner, for custom scripts, macros, integrations and support. Our team is available Monday to Friday, 9am to 6pm UK time.',
}

export default function Page() {
  return <ContactUsPage form={formsReady() ? <ContactForm /> : undefined} />
}
