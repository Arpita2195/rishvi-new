import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { Testimonials } from '@/shared/components/sections/Testimonials'
import { pageHref } from '@/shared/config/routes'
import { Bento } from './blocks/Bento'
import { Checklist } from './blocks/Checklist'
import { Mosaic } from './blocks/Mosaic'
import { Others } from './blocks/Others'
import { Pictures } from './blocks/Pictures'
import { Platforms } from './blocks/Platforms'
import { Reasons } from './blocks/Reasons'
import { Split } from './blocks/Split'
import { Spotlight } from './blocks/Spotlight'
import { Steps } from './blocks/Steps'
import { StoreMap } from './blocks/StoreMap'
import type { Block, MarketingPage } from './marketing-pages.types'
import styles from './PageRenderer.module.css'

/** What every block gets besides its own text. */
export interface Placement {
  /** Id of the heading. */
  id: string
  /** On the light tint instead of white. */
  tint: boolean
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
      <div className={styles.blocks}>
        {blocks.map((block, i) => (
          <PageBlock key={i} block={block} page={page} place={{ id: `section-${i + 1}`, tint: i % 2 === 1 }} />
        ))}
      </div>
      <Cta />
    </>
  )
}
