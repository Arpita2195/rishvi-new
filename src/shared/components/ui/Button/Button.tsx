import type { ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './Button.module.css'

interface ButtonProps {
  href: string
  className?: string
  children: ReactNode
}

export function Button({ href, className, children }: ButtonProps) {
  return (
    <a className={cx(styles.button, className)} href={href}>
      {children}
    </a>
  )
}
