import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { Partner } from '@/shared/components/sections/Partner'
import { Stats } from '@/shared/components/sections/Stats'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { CardGrid } from './components/CardGrid'
import { CategoryHero } from './components/CategoryHero'
import { HubScene } from './drawings/heroes/HubScene'
import { FeatureCards } from './components/FeatureCards'
import { CategoryFaq } from './components/Questions'
import { hub } from './data/hub'
import { serviceDrawings } from './drawings'

/** The main Linnworks page: the services, the partnership and the experience behind them. */
export function LinnworksPage() {
  const { intro, services, cards, faq, questions, experience, achievements } = hub

  return (
    <>
      <Banner title="Linnworks" />
      <CategoryHero content={intro} drawing={<HubScene />} />
      <CardGrid content={services} cards={cards} drawings={serviceDrawings} more="Learn More" />
      <Partner directional badgeHref="https://www.linnworks.com/partners/" />
      <CategoryFaq content={faq} questions={questions} />
      <RevealSection aria-labelledby="experience-heading">
        <div className="wrap">
          <SectionIntro id="experience-heading" kicker={experience.kicker} heading={experience.heading} centered />
        </div>
      </RevealSection>
      <Stats items={experience.facts} label="Our experience" />
      <FeatureCards id="achievements-heading" {...achievements} icons />
      <Cta heading="Tell Us What Your Linnworks Should Do" />
    </>
  )
}
