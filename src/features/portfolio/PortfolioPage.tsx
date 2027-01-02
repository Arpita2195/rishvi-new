import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { Showcase } from './components/Showcase'
import { title } from './data/content'

export function PortfolioPage() {
  return (
    <>
      <Banner title={title} />
      <Showcase />
      <Cta heading="Tell Us About Your Own Project" />
    </>
  )
}
