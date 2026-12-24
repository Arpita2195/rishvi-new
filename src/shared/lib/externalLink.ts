import { site } from '@/shared/config/site'

const ownOrigin = new URL(site.url).origin

/**
 * Attributes that open another company's website in a new tab.
 * Empty for our own pages (this app and the live site) and for mailto: and tel: links.
 */
export function externalLinkProps(href: string): { target?: '_blank'; rel?: string } {
  const isExternal = href.startsWith('https://') && new URL(href).origin !== ownOrigin
  return isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}
