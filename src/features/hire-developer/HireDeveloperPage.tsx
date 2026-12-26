import { InnerPage } from '@/shared/components/layout/InnerPage'
import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { Faq } from './components/Faq'
import { Journey } from './components/Journey'
import { WhyHire } from './components/WhyHire'

/** The Hire Developer sections, in page order. */
export function HireDeveloperPage() {
  return (
    <InnerPage>
      <Banner title="Hire Developer" />
      <WhyHire />
      <Journey />
      <Faq />
      <Cta />
    </InnerPage>
  )
}
