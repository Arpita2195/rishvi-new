import { ArrowRight } from 'lucide-react'
import type { ComponentPropsWithoutRef } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './Button.module.css'

interface ButtonProps extends ComponentPropsWithoutRef<'a'> {
  href: string
  /** Only the small button in the header goes without. */
  arrow?: boolean
}

/** The site's one filled button, always with the same size and arrow. */
export function Button({ className, arrow = true, children, ...props }: ButtonProps) {
  return (
    <a {...props} className={cx(styles.button, className)}>
      {children}
      {arrow && <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />}
    </a>
  )
}
