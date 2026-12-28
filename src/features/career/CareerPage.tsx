import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { Application } from './components/Application'
import { JobOpenings } from './components/JobOpenings'
import { WhyJoin } from './components/WhyJoin'

/** The Career sections, in page order. */
export function CareerPage() {
  return (
    <>
      <Banner title="Career" />
      <JobOpenings />
      <WhyJoin />
      <Application />
      <Cta />
    </>
  )
}
