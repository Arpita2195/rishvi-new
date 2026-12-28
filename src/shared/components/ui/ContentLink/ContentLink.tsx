import type { ComponentPropsWithoutRef } from 'react'
import { linkHref, type RoutePath } from '@/shared/config/routes'
import { isPost } from '@/shared/lib/content'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { keepWhole } from '@/shared/lib/keepWhole'

/** A paragraph in an MDX file. */
export function ContentText({ children }: ComponentPropsWithoutRef<'p'>) {
  return <p>{keepWhole(children)}</p>
}

/** The address of a link in an MDX file. Our own pages are written as /contact-us/ there, other websites with https:// */
export function contentHref(href: string): string {
  if (/^(#|mailto:|tel:)/.test(href) || isPost(href)) return href
  return linkHref(href as RoutePath | `https://${string}`)
}

/** A link in an MDX file. */
export function ContentLink({ href = '', children }: ComponentPropsWithoutRef<'a'>) {
  const address = contentHref(href)
  return (
    <a href={address} {...externalLinkProps(address)}>
      {children}
    </a>
  )
}
