import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { HeroScreens } from './components/HeroScreens'
import { Showcase } from './components/Showcase'
import { title } from './data/content'

export function PortfolioPage() {
  return (
    <>
      <Banner title={title} drawing={<HeroScreens />} />
      <Showcase />
      <Cta />
    </>
  )
}
