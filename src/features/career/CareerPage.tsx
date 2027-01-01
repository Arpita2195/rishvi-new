import type { ReactNode } from 'react'
import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { Application } from './components/Application'
import { JobOpenings } from './components/JobOpenings'
import { WhyJoin } from './components/WhyJoin'

/** The Career sections, in page order. The route passes the form in, as it belongs to another feature. */
export function CareerPage({ form }: { form: ReactNode }) {
  return (
    <>
      <Banner title="Career" />
      <JobOpenings />
      <WhyJoin />
      <Application form={form} />
      <Cta heading="Do You Have a Question Before You Apply?" />
    </>
  )
}
