import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { Faq } from '@/shared/components/sections/Faq'
import { Stats } from '@/shared/components/sections/Stats'
import { Testimonials } from '@/shared/components/sections/Testimonials'
import { pageHref } from '@/shared/config/routes'
import { keepWhole } from '@/shared/lib/keepWhole'
import { Bento } from './blocks/Bento'
import { Checklist } from './blocks/Checklist'
import { Compare } from './blocks/Compare'
import { Mosaic } from './blocks/Mosaic'
import { Others } from './blocks/Others'
import { Pictures } from './blocks/Pictures'
import { Platforms } from './blocks/Platforms'
import { Reasons } from './blocks/Reasons'
import { Report } from './blocks/Report'
import { Services } from './blocks/Services'
import { Signs } from './blocks/Signs'
import { Split } from './blocks/Split'
import { Spotlight } from './blocks/Spotlight'
import { Steps } from './blocks/Steps'
import { StoreMap } from './blocks/StoreMap'
import type { Block, MarketingPage } from './marketing-pages.types'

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
    case 'stats':
      return <Stats />
    case 'faq':
      return (
        <Faq
          intro={block.intro}
          who={block.who}
          items={block.items.map(({ question, answer }) => ({ title: question, content: <p>{keepWhole(answer)}</p> }))}
        />
      )
    case 'testimonials':
      return <Testimonials items={block.items} />
  }
}

/** A service page made from standard blocks. White and tinted sections take turns. */
export function PageRenderer({ page }: { page: MarketingPage }) {
  const { title, parent, blocks } = page
  return (
    <>
      <Banner title={title} trail={parent && [{ label: parent.label, href: pageHref(parent.path) }]} />
      {blocks.map((block, i) => (
        <PageBlock key={i} block={block} page={page} place={{ id: `section-${i + 1}`, tint: i % 2 === 1, first: !i }} />
      ))}
      <Cta />
    </>
  )
}
