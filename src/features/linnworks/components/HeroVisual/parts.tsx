import { Check } from 'lucide-react'
import { cx } from '@/shared/lib/cx'
import base from './HeroVisual.module.css'

/** The line between two steps; two of them for data that goes both ways. */
export function Connector({ twoWay }: { twoWay?: boolean }) {
  return (
    <div className={base.connectors}>
      <span className={base.line} data-motion="line">
        <span className={base.pulse} />
      </span>
      {twoWay && (
        <span className={cx(base.line, base.up)} data-motion="line-up">
          <span className={base.pulse} />
        </span>
      )}
    </div>
  )
}

export function CheckMark() {
  return (
    <span className={base.check} data-motion="mark">
      <Check size={12} strokeWidth={3.2} />
    </span>
  )
}
