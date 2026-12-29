import type { ReactNode } from 'react'
import { FlowLines } from '@/shared/components/ui/FlowLines'
import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import type { ListItem, Picture } from '../../linnworks.types'
import styles from './GuideIntro.module.css'
import { Photos } from './Photos'
import { SetupStepsMotion } from './SetupStepsMotion'

interface Props {
  kicker: string
  heading: string
  intro: ReactNode[]
  images?: Picture[]
  /** A drawn card in place of the pictures. */
  visual?: ReactNode
  /** Gives the visual the larger half. */
  wide?: boolean
  /** Numbered points under the words, with the line that introduces them. */
  listLead?: string
  list?: ListItem[]
  installUrl?: string
  /** Another button under the words, in place of Install Now. */
  action?: { label: string; href: string }
  /** Short proofs under the button, like certifications. */
  badges?: string[]
}

/** The top of a guide page: what it is, how to start, and its pictures. */
export function GuideIntro({ kicker, heading, intro, images, visual, wide, listLead, list, installUrl, action, badges }: Props) {
  const button = action ?? (installUrl ? { label: 'Install Now', href: installUrl } : undefined)

  return (
    <RevealSection className={styles.section} aria-labelledby="macro-heading">
      <FlowLines className={styles.lines} />
      <div className={cx('wrap', styles.grid, wide && styles.wide)}>
        <div>
          <SectionIntro id="macro-heading" kicker={kicker} heading={heading} />
          <div className={cx('prose', styles.text)} data-motion="reveal-left" data-delay="0.08">
            {intro.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </div>
          {list && (
            <div>
              {listLead && (
                <p className={styles.lead} data-motion="reveal">
                  {listLead}
                </p>
              )}
              <SetupStepsMotion>
                <div className={styles.setupWrap}>
                  <span className={styles.setupLine} data-motion="setupLine" aria-hidden="true" />
                  <ol className={styles.setup}>
                    {list.map(item => (
                      <li key={typeof item === 'string' ? item : item.text} data-motion="setupItem">
                        {typeof item === 'string' ? (
                          item
                        ) : (
                          <span>
                            {item.text}
                            <span className={styles.links}>
                              {item.links.map(({ label, href }) => (
                                <a key={href} href={href} {...externalLinkProps(href)}>
                                  {label}
                                </a>
                              ))}
                            </span>
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              </SetupStepsMotion>
            </div>
          )}
          {button && (
            <div className={styles.install} data-motion="pop" data-delay="0.15">
              <Button href={button.href} {...externalLinkProps(button.href)}>
                {button.label}
              </Button>
            </div>
          )}
          {badges && (
            <ul className={styles.badges}>
              {badges.map((badge, i) => (
                <li key={badge} data-motion="pop" data-delay={i * 0.06}>
                  {badge}
                </li>
              ))}
            </ul>
          )}
        </div>
        {visual ?? (images && <Photos images={images} />)}
      </div>
    </RevealSection>
  )
}
