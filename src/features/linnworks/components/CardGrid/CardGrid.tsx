import { ArrowRight } from 'lucide-react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref, type RoutePath } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { FeatureCardsMotion } from '../FeatureCards/FeatureCardsMotion'
import { GlowList, glowStyles } from '../GlowList'
import { IconPair } from '../IconPair'
import styles from './CardGrid.module.css'

interface Props {
  content: { kicker: string; heading: string; lead: string }
  cards: { name: string; text: string; href: RoutePath }[]
  /** The same icon on every card; without it each card has its own. */
  icon?: string
  /** The words of each card's link. */
  more?: string
}

/** A category's pages, one card each. */
export function CardGrid({ content, cards, icon, more = 'Read More' }: Props) {
  return (
    <RevealSection aria-labelledby="apps-heading">
      <div className="wrap">
        <SectionIntro id="apps-heading" kicker={content.kicker} heading={content.heading} lead={content.lead} centered />
        <FeatureCardsMotion>
        <GlowList className={cx(styles.grid, cards.length === 4 && styles.pair)}>
          {cards.map(({ name, text, href }, i) => {
            return (
              <li key={href} data-motion="reveal" data-delay={(i % (cards.length === 4 ? 2 : 3)) * 0.06}>
                <a className={`${styles.card} ${glowStyles.card}`} href={pageHref(href)} data-motion="card">
                  <span className={glowStyles.glow} data-motion="glow" aria-hidden="true" />
                  <IconPair name={icon ?? href.split('/').at(-2)!} motion="marker" />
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
