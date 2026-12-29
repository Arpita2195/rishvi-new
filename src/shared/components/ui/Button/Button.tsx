import { ArrowRight } from 'lucide-react'
import type { ComponentPropsWithoutRef } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './Button.module.css'

type LinkProps = ComponentPropsWithoutRef<'a'> & { href: string }
type SubmitProps = ComponentPropsWithoutRef<'button'> & { type: 'submit'; href?: undefined }

type ButtonProps = (LinkProps | SubmitProps) & {
  /** Only the small button in the header goes without. */
  arrow?: boolean
}

/** The site's one filled button, always with the same size and arrow: a link, or the button that sends a form. */
export function Button({ className, arrow = true, children, ...props }: ButtonProps) {
  const content = (
    <>
      {children}
      {arrow && <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />}
    </>
  )
  const classes = cx(styles.button, className)
  return props.href === undefined ? (
    <button {...props} className={classes}>
      {content}
    </button>
  ) : (
    <a {...props} className={classes}>
      {content}
    </a>
  )
}
