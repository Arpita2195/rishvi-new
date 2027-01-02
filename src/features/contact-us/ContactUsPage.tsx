import type { ReactNode } from 'react'
import { Banner } from '@/shared/components/sections/Banner'
import { Channels } from './components/Channels'
import { Locations } from './components/Locations'
import { Message } from './components/Message'
import { NextSteps } from './components/NextSteps'
import { Support } from './components/Support'

/** The Contact Us sections, in page order. The route passes the form in, as it belongs to another feature. */
export function ContactUsPage({ form }: { form: ReactNode }) {
  return (
    <>
      <Banner title="Contact Us" heading="Contact Rishvi Ltd — Linnworks & Odoo Experts" />
      <Channels />
      <Message form={form} />
      <NextSteps />
      <Support />
      <Locations />
    </>
  )
}
