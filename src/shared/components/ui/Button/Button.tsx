import type { ComponentPropsWithoutRef } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './Button.module.css'

interface ButtonProps extends ComponentPropsWithoutRef<'a'> {
  href: string
}

/** The site's one filled button. Sections may set its margins and padding, not its look. */
export function Button({ className, ...props }: ButtonProps) {
  return <a {...props} className={cx(styles.button, className)} />
}
