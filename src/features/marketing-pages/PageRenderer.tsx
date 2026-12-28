import { Banner } from '@/shared/components/sections/Banner'
import { Certification } from '@/shared/components/sections/Certification'
import { Cta } from '@/shared/components/sections/Cta'
import { Faq } from '@/shared/components/sections/Faq'
import { Stats } from '@/shared/components/sections/Stats'
import { Testimonials } from '@/shared/components/sections/Testimonials'
import { pageHref } from '@/shared/config/routes'
import { keepWhole } from '@/shared/lib/keepWhole'
import { Band } from './blocks/Band'
import { Bento } from './blocks/Bento'
import { Chart } from './blocks/Chart'
import { Checklist } from './blocks/Checklist'
import { Climb } from './blocks/Climb'
import { Compare } from './blocks/Compare'
import { Corners } from './blocks/Corners'
import { Hero } from './blocks/Hero'
import { LatestNews } from './blocks/LatestNews'
import { Mosaic } from './blocks/Mosaic'
import { Others } from './blocks/Others'
import { Pictures } from './blocks/Pictures'
import { Platforms } from './blocks/Platforms'
import { Reasons } from './blocks/Reasons'
import { Report } from './blocks/Report'
import { Road } from './blocks/Road'
import { Services } from './blocks/Services'
import { Signs } from './blocks/Signs'
import { Split } from './blocks/Split'
import { Spotlight } from './blocks/Spotlight'
import { Steps } from './blocks/Steps'
import { StoreMap } from './blocks/StoreMap'
import { Ticks } from './blocks/Ticks'
import type { Block, MarketingPage } from './marketing-pages.types'
import styles from './PageRenderer.module.css'

/** What every block gets besides its own text. */
export interface Placement {
  /** Id of the heading. */
  id: string
  /** On the light tint instead of white. */
  tint: boolean
  /** Right under the banner. */
  first: boolean
}

function PageBlock({ block, place, page }: { block: Block; place: Placement; page: MarketingPage }) {
  switch (block.type) {
    case 'split':
      return <Split {...block} {...place} />
    case 'spotlight':
      return <Spotlight {...block} {...place} />
    case 'steps':
      return <Steps {...block} {...place} />
    case 'reasons':
      return <Reasons {...block} {...place} />
    case 'bento':
      return <Bento {...block} {...place} />
    case 'checklist':
      return <Checklist {...block} {...place} />
    case 'pictures':
      return <Pictures {...block} {...place} />
    case 'storeMap':
      return <StoreMap {...block} {...place} />
    case 'mosaic':
      return <Mosaic {...block} {...place} />
    case 'platforms':
      return <Platforms {...block} {...place} />
    case 'others':
      return <Others current={page.path} {...place} />
    case 'signs':
      return <Signs {...block} {...place} />
    case 'report':
      return <Report {...block} {...place} />
    case 'services':
      return <Services {...block} {...place} />
    case 'compare':
      return <Compare {...block} {...place} />
    case 'road':
      return <Road {...block} {...place} />
    case 'climb':
      return <Climb {...block} {...place} />
    case 'chart':
      return <Chart {...block} {...place} />
    case 'corners':
      return <Corners {...block} {...place} />
    case 'band':
      return <Band {...block} {...place} />
    case 'certification':
      return <Certification intro={block.intro} logosOnly={block.logosOnly} />
    case 'news':
      return <LatestNews {...block} />
    case 'stats':
      return <Stats />
    case 'faq':
      return (
        <Faq
          intro={block.intro}
          who={block.who}
          items={block.items.map(({ question, answer, points }) => ({
            title: question,
            content: (
              <>
                <p>{keepWhole(answer)}</p>
                {points && <Ticks className={styles.answerPoints} items={points} />}
              </>
            ),
          }))}
        />
      )
    case 'testimonials':
      return <Testimonials items={block.items} />
  }
}

/** A service page made from standard blocks. White and tinted sections take turns. */
export function PageRenderer({ page }: { page: MarketingPage }) {
  const { title, parent, hero, blocks, noCta } = page
  return (
    <>
      {hero ? (
        <Hero title={title} {...hero} />
      ) : (
        <Banner title={title} trail={parent && [{ label: parent.label, href: pageHref(parent.path) }]} />
      )}
      {blocks.map((block, i) => (
        <PageBlock key={i} block={block} page={page} place={{ id: `section-${i + 1}`, tint: i % 2 === 1, first: !i && !hero }} />
      ))}
      {!noCta && <Cta />}
    </>
  )
}
