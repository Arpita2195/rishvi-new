import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { routes } from '@/shared/config/routes'
import { ConfigureSteps } from './components/ConfigureSteps'
import { FeatureCards } from './components/FeatureCards'
import { GuideIntro } from './components/GuideIntro'
import { HelpCards } from './components/HelpCards'
import { ScreenGallery } from './components/ScreenGallery'
import { hyperLook } from './data/apps'

export function HyperLookPage() {
  const { intro, whyUs, screens, install } = hyperLook

  return (
    <>
      <Banner title={hyperLook.name} parents={[{ label: 'Linnworks', href: routes.linnworks }]} />
      <GuideIntro kicker={intro.kicker} heading={intro.heading} intro={intro.paragraphs} images={intro.images} />
      <FeatureCards id="why-heading" {...whyUs} icons />
      <ScreenGallery kicker={screens.kicker} heading={screens.heading} screens={screens.items} />
      <ConfigureSteps kicker="Our App" heading={install.heading} lead={install.lead} steps={install.steps} plain />
      <HelpCards tinted />
      <Cta />
    </>
  )
}
