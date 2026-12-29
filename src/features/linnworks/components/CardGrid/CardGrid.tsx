import { ArrowRight } from 'lucide-react'
import type { ComponentType } from 'react'
import { BuildOnScroll } from '@/shared/components/ui/BuildOnScroll'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref, type RoutePath } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { FeatureCardsMotion } from '../FeatureCards/FeatureCardsMotion'
import { GlowList, glowStyles } from '@/shared/components/ui/GlowList'
import { CardIcon } from '../CardIcon'
import { IconPair } from '../IconPair'
import styles from './CardGrid.module.css'

interface Props {
  content: { kicker: string; heading: string; lead: string }
  cards: { name: string; text: string; href: RoutePath }[]
  /** The icons from the live site, which has one for each macro. */
  liveIcons?: boolean
  /** A small drawing on top of each card, by its address, in place of an icon. */
  drawings?: Partial<Record<RoutePath, ComponentType>>
  /** The words of each card's link. */
  more?: string
}

/** A category's pages, one card each. */
export function CardGrid({ content, cards, liveIcons, drawings, more = 'Read More' }: Props) {
  return (
    <RevealSection aria-labelledby="apps-heading">
      <div className="wrap">
        <SectionIntro id="apps-heading" kicker={content.kicker} heading={content.heading} lead={content.lead} centered />
        <FeatureCardsMotion>
        <GlowList className={cx(styles.grid, cards.length === 4 && styles.pair, cards.length === 1 && styles.alone)}>
          {cards.map(({ name, text, href }, i) => {
            const Scene = drawings?.[href]
            return (
              <li key={href} data-motion="reveal" data-delay={(i % (cards.length === 4 ? 2 : 3)) * 0.06}>
                <a className={cx(styles.card, Scene && styles.drawn, glowStyles.card)} href={pageHref(href)} data-motion="card">
                  <span className={glowStyles.glow} data-motion="glow" aria-hidden="true" />
                  {Scene ? (
                    <BuildOnScroll className={styles.scene}>
                      <Scene />
                    </BuildOnScroll>
                  ) : liveIcons ? (
                    <IconPair name={href.split('/').at(-2)!} motion="marker" />
                  ) : (
                    <CardIcon title={name} motion="marker" />
                  )}
                  <h3 data-motion="point">{name}</h3>
                  <p data-motion="point">{text}</p>
                  <span className={styles.more} data-motion="point">
                    {more} <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                </a>
              </li>
            )
          })}
        </GlowList>
        </FeatureCardsMotion>
      </div>
    </RevealSection>
  )
}
