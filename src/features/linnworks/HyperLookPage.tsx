import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { routes } from '@/shared/config/routes'
import { ConfigureSteps } from './components/ConfigureSteps'
import { FeatureCards } from './components/FeatureCards'
import { GuideIntro } from './components/GuideIntro'
import { HelpCards } from './components/HelpCards'
import { PhoneStage } from './components/PhoneStage'
import { ScreenGallery } from './components/ScreenGallery'
import { hyperLook } from './data/apps'

export function HyperLookPage() {
  const { intro, phones, whyUs, screens, install } = hyperLook

  return (
    <>
      <Banner title={hyperLook.name} trail={[{ label: 'Linnworks', href: routes.linnworks }]} />
      <GuideIntro kicker={intro.kicker} heading={intro.heading} intro={intro.paragraphs} visual={<PhoneStage images={phones} />} />
      <FeatureCards id="why-heading" {...whyUs} icons />
      <ScreenGallery kicker={screens.kicker} heading={screens.heading} screens={screens.items} />
      <ConfigureSteps kicker="Setup Guide" heading={install.heading} lead={install.lead} steps={install.steps} plain />
      <HelpCards tinted />
      <Cta heading="See Your Linnworks Sales on Your Phone" />
    </>
  )
}
