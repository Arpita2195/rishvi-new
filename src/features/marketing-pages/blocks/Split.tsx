import { BadgeCheck } from 'lucide-react'
import type { ReactNode } from 'react'
import { CheckList } from '@/shared/components/ui/CheckList'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import type { SplitBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { ActionButton } from './ActionButton'
import { Drawing } from './Drawing'
import { RichText } from './RichText'
import { Section } from './Section'
import styles from './Split.module.css'
import { Ticks } from './Ticks'

export function Split({ kicker, heading, paragraphs = [], points, button, facts, note, items, form, drawing, drawingText, wideDrawing, flip, anchor, ...place }: Omit<SplitBlock, 'form'> & Placement & { form?: ReactNode }) {
  return (
    <Section anchor={anchor} {...place}>
      <div className={cx(styles.grid, flip && styles.flip, wideDrawing && styles.wideDrawing, place.first && styles.first, Boolean(form) && styles.withForm)}>
        <div>
          <SectionIntro id={place.id} kicker={kicker} heading={heading} />
          <div className={cx('prose', styles.text)}>
            {paragraphs.map(text => (
              <p key={text} data-motion="reveal">
                <RichText>{text}</RichText>
              </p>
            ))}
          </div>
          {points && <Ticks items={points} />}
          {items && <CheckList items={items} />}
          {note && (
            <p className={styles.note} data-motion="reveal">
              {keepWhole(note)}
            </p>
          )}
          {form && <div data-motion="reveal">{form}</div>}
          {button && !form && (
            <div className={styles.action} data-motion="reveal" data-delay="0.1">
              <ActionButton {...button} />
            </div>
          )}
        </div>
        <Drawing name={drawing} className={styles.drawing} text={drawingText} atOnce={place.first} />
      </div>
      {facts && (
        <ul className={styles.facts}>
          {facts.map(fact => (
            <li key={fact}>
              <BadgeCheck size={24} strokeWidth={2} aria-hidden="true" />
              <span>{keepWhole(fact)}</span>
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}
