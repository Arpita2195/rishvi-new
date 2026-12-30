import { Button } from '@/shared/components/ui/Button'
import { contentHref } from '@/shared/components/ui/ContentLink'
import { externalLinkProps } from '@/shared/lib/externalLink'
import type { ButtonLink } from '../marketing-pages.types'

/** The button of a block. */
export function ActionButton({ label, href }: ButtonLink) {
  const address = contentHref(href)
  return (
    <Button href={address} {...externalLinkProps(address)}>
      {label}
    </Button>
  )
}
