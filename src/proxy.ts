import { NextResponse, type NextRequest } from 'next/server'
import { replacedArticles } from '@/shared/config/redirects'
import { routes } from '@/shared/config/routes'

const CATEGORIES = new Set([
  'odoo-vs-xero',
  'odoo',
  'uae-e-invoicing',
  'uk-e-invoicing',
  'ecommerce-system-integrations',
  'linnworks',
  'linnacademy',
])

const MOVED_ARTICLES: Record<string, string> = {
  '/optimizing-your-ebay-store-with-comprehensive-audit-services':
    '/ecommerce-system-integrations/optimizing-your-ebay-store-with-comprehensive-audit-services/',
  '/what-can-amazon-virtual-assistants-help-you-scale-up-your-business':
    '/ecommerce-system-integrations/what-can-amazon-virtual-assistants-help-you-scale-up-your-business/',
  '/ai-powered-personalization-in-magento-how-to-boost-conversions-in-2024':
    '/ecommerce-system-integrations/ai-powered-personalization-in-magento-how-to-boost-conversions-in-2024/',
  '/enhancing-e-commerce-platforms-shopify-magento-and-woocommerce-development':
    '/ecommerce-system-integrations/enhancing-e-commerce-platforms-shopify-magento-and-woocommerce-development/',
  '/ecommerce-helpdesk-how-does-it-work-why-is-it-so-crucial':
    '/ecommerce-system-integrations/ecommerce-helpdesk-how-does-it-work-why-is-it-so-crucial/',
  '/e-invoicing-in-the-uae-why-it-is-becoming-mandatory':
    '/uae-e-invoicing/e-invoicing-in-the-uae-why-it-is-becoming-mandatory/',
}

const EXACT_REDIRECTS: Record<string, string> = {
  '/category': routes.blog,
  '/blog/page/1': routes.blog,
  '/contact': routes.contactUs,
  '/sitemap_index.xml': '/sitemap.xml',
  '/ecommerce-system-integrations/tips-to-take-control-of-your-customer-service-2':
    '/ecommerce-system-integrations/tips-to-take-control-of-your-customer-service/',
  '/ecommerce-system-integrations/customer-service-statistics-you-must-know-2':
    '/ecommerce-system-integrations/customer-service-statistics-you-must-know/',
  ...MOVED_ARTICLES,
  ...Object.fromEntries(
    Object.entries(replacedArticles).map(([slug, destination]) => [`/ecommerce-system-integrations/${slug}`, destination]),
  ),
}

function legacyDestination(pathname: string): string | null {
  const clean = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
  if (clean in EXACT_REDIRECTS) return EXACT_REDIRECTS[clean]

  const categoryMatch = /^\/category\/([^/]+)(?:\/(.*))?$/.exec(clean)
  if (categoryMatch) {
    const [, id, rest = ''] = categoryMatch
    if (!CATEGORIES.has(id)) return routes.blog
    if (rest === 'feed' || rest === 'page/1') return `/category/${id}/`
  }

  if (/^\/author\/.+/.test(clean) || /^\/blog\/\d+$/.test(clean)) return routes.blog
  if (/^\/docs-category\/.+/.test(clean)) return routes.docs

  const docsMdMatch = /^\/docs\/([\w-]+)\.md$/.exec(clean)
  if (docsMdMatch) return `${routes.docs}${docsMdMatch[1]}/`

  return null
}

function permanentRedirect(destination: string, request: NextRequest) {
  return NextResponse.redirect(new URL(destination, request.url), 308)
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const destination = legacyDestination(pathname)
  if (destination) return permanentRedirect(destination, request)

  // Preserve trailingSlash: true for all non-file routes in a single redirect
  const lastSegment = pathname.slice(pathname.lastIndexOf('/') + 1)
  if (!pathname.endsWith('/') && !lastSegment.includes('.')) {
    return permanentRedirect(`${pathname}/${search}`, request)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/|api/|favicon\\.ico$).*)'],
}
