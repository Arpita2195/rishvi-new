export type CategoryId = 'websites' | 'apps' | 'odoo'

export interface Category {
  id: CategoryId
  label: string
}

export interface Project {
  /** The name of the picture files. */
  slug: string
  name: string
  category: CategoryId
  /** The website or the app in its store. */
  href?: `https://${string}`
  tags: readonly string[]
  /** For websites: in the words of the site itself. */
  description?: string
  /** Screenshots in public/portfolio/sites/, 1000 and 360 pixels wide, with these heights, and the top of the wide one for the card. */
  screens?: { desktop: number; mobile: number }
  /** Without screenshots: public/portfolio/[slug].webp, 1100 pixels wide. */
  image?: { alt: string }
}
