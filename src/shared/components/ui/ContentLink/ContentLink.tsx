import type { ComponentPropsWithoutRef } from 'react'
import { linkHref, type RoutePath } from '@/shared/config/routes'
import { externalLinkProps } from '@/shared/lib/externalLink'

/** A link in an MDX file. Our own pages are written as /contact-us/ there, other websites with https:// */
export function ContentLink({ href = '', children }: ComponentPropsWithoutRef<'a'>) {
  const address = href.startsWith('#') ? href : linkHref(href as RoutePath | `https://${string}`)
  return (
    <a href={address} {...externalLinkProps(address)}>
      {children}
    </a>
  )
}
