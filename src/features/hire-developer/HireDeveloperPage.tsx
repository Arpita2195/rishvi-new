import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { RelatedPages } from '@/shared/components/sections/RelatedPages'
import { routes } from '@/shared/config/routes'
import { Faq } from './components/Faq'
import { Journey } from './components/Journey'
import { WhyHire } from './components/WhyHire'

/** The Hire Developer sections, in page order. */
export function HireDeveloperPage() {
  return (
    <>
      <Banner title="Hire Developer" />
      <WhyHire />
      <Journey />
      <Faq />
      <RelatedPages of={routes.hireDeveloper} />
      <Cta heading="Tell Us Which Developer You Need" />
    </>
  )
}
