import { Mail, Phone } from 'lucide-react'
import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { GlowList, glowStyles } from '@/shared/components/ui/GlowList'
import styles from './HelpCards.module.css'

const ways = [
  {
    Icon: Mail,
    title: 'Email Us',
    text: "Simply drop us an email at info@rishvi.co.uk and you'll receive a reply within 24 hours",
    label: 'Email Us',
    href: 'mailto:info@rishvi.co.uk',
  },
  {
    Icon: Phone,
    title: 'Give us a call',
    text: 'Our Experts are standing by Monday to Friday from 9am to 5pm EST.',
    label: '07536677692',
    href: 'tel:07536677692',
  },
]

/** How to get help with one of Rishvi's apps. */
export function HelpCards({ tinted }: { tinted?: boolean }) {
  return (
    <RevealSection className={cx(tinted && styles.tinted)} aria-labelledby="help-heading">
      <div className="wrap">
        <SectionIntro
          id="help-heading"
          kicker="Contact Us"
          heading="We Are Here For You"
          lead="Write email to us or call with us if you have any feedback or need any help"
          centered
        />
        <GlowList className={styles.grid}>
          {ways.map(({ Icon, title, text, label, href }, i) => (
            <li key={href} data-motion={i ? 'reveal-right' : 'reveal-left'}>
              <div className={cx(styles.card, glowStyles.card)} data-motion="card">
                <span className={glowStyles.glow} data-motion="glow" aria-hidden="true" />
                <span className={styles.icon} aria-hidden="true">
                  <Icon size={26} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
                <Button href={href}>{label}</Button>
              </div>
            </li>
          ))}
        </GlowList>
      </div>
    </RevealSection>
  )
}
