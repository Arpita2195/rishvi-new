import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { RelatedPages } from '@/shared/components/sections/RelatedPages'
import { routes } from '@/shared/config/routes'
import { FeatureCards } from './components/FeatureCards'
import { GuideIntro } from './components/GuideIntro'
import { CategoryFaq } from './components/Questions'
import { ScriptsAbout } from './components/ScriptsAbout'
import { CloseContactScene, ScanScene } from './drawings/appScenes'
import { SitesScene } from './drawings/hubScenes'
import { revolutionizing } from './data/apps'

export function RevolutionizingPage() {
  const { intro, efficient, about, whyUs, benefits } = revolutionizing

  return (
    <>
      <Banner title={revolutionizing.name} trail={[{ label: 'Linnworks', href: routes.linnworks }]} />
      <GuideIntro kicker={intro.kicker} heading={intro.heading} intro={intro.paragraphs} visual={<ScanScene />} />
      <FeatureCards id="efficient-heading" {...efficient} wideDrawing={<SitesScene />} />
      <ScriptsAbout drawing={<CloseContactScene />} about={about} strengths={[]} />
      <FeatureCards id="why-heading" {...whyUs} icons />
      <CategoryFaq content={benefits.content} questions={benefits.items} tinted />
      <RelatedPages of={routes.revolutionizingInventoryManagement} />
      <Cta heading="See All Your Stock in One Place" />
    </>
  )
}
