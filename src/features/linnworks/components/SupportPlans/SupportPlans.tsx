import { Check, Phone, type LucideIcon } from 'lucide-react'
import { Button } from '@/shared/components/ui/Button'
import { GlowList, glowStyles } from '@/shared/components/ui/GlowList'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { site } from '@/shared/config/site'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import type { Picture } from '../../linnworks.types'
import { Unveil } from '../FeatureCards/Unveil'
import styles from './SupportPlans.module.css'

interface Props {
  kicker: string
  heading: string
  lead: string
  /** Stands where a price would. */
  note: string
  action: { label: string; href: string }
  cards: { title: string; text: string; Icon: LucideIcon; items: string[] }[]
  image: Picture
}

/** A wide picture with the two support plans rising over its lower edge. */
export function SupportPlans({ kicker, heading, lead, note, action, cards, image }: Props) {
  const { alt, ...picture } = image

  return (
    <RevealSection aria-labelledby="plans-heading">
      <div className="wrap">
        <SectionIntro id="plans-heading" kicker={kicker} heading={heading} lead={lead} centered />
        <Unveil>
          <img {...picture} alt={alt} className={styles.photo} loading="lazy" decoding="async" />
        </Unveil>
        <GlowList className={styles.plans}>
          {cards.map(({ title, text, Icon, items }, i) => (
            <li key={title} className={styles.item} data-motion="reveal" data-delay={i * 0.1}>
              <div className={cx(styles.card, glowStyles.card, i > 0 && styles.featured)} data-motion="card">
                <span className={glowStyles.glow} data-motion="glow" aria-hidden="true" />
                <span className={styles.icon} data-motion="pop" data-delay={0.1 + i * 0.1} aria-hidden="true">
                  <Icon size={28} strokeWidth={1.8} />
                </span>
                <h3>{keepWhole(title)}</h3>
                <p className={styles.text}>{keepWhole(text)}</p>
                <p className={styles.note}>
                  <a href={`tel:${site.phone}`}>
                    <Phone size={17} strokeWidth={2.4} aria-hidden="true" />
                    {note}
                  </a>
                </p>
                <ul className={styles.list}>
                  {items.map((item, n) => (
                    <li key={item} data-motion="reveal-left" data-delay={Math.min(n * 0.04, 0.28)}>
                      <Check size={17} strokeWidth={2.6} aria-hidden="true" />
                      <span>{keepWhole(item)}</span>
                    </li>
                  ))}
                </ul>
                <div className={styles.action}>
                  <Button href={action.href} {...externalLinkProps(action.href)}>
                    {action.label}
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </GlowList>
      </div>
    </RevealSection>
  )
}
