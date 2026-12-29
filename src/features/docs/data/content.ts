import { routes, type RoutePath } from '@/shared/config/routes'

export const docsLabel = 'Docs'

/** Where the category in the breadcrumb leads. A category without a page is plain text. */
export const categoryPages: Partial<Record<string, RoutePath>> = {
  'Odoo Services': routes.odooPartner,
}

export const updatedLabel = 'Updated on'
export const contentsTitle = 'Table of Contents'
/** A page with fewer headings than this needs no table of contents. */
export const contentsFrom = 8
export const shareLabel = 'Share This Article :'
export const help = { question: 'Still stuck?', link: 'How can we help?' }

/** The pages where other websites let a visitor share an address. */
export const shareTargets: readonly { label: string; address: `https://${string}` }[] = [
  { label: 'Facebook', address: 'https://www.facebook.com/sharer/sharer.php?u=' },
  { label: 'X', address: 'https://twitter.com/intent/tweet?url=' },
  { label: 'LinkedIn', address: 'https://www.linkedin.com/shareArticle?mini=true&url=' },
  { label: 'Pinterest', address: 'https://pinterest.com/pin/create/button/?url=' },
]
