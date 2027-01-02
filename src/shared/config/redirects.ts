import { routes } from './routes'

/** The article lists that have a page at /category/ (their folders in content/posts/). */
const categories = 'odoo-vs-xero|odoo|uae-e-invoicing|uk-e-invoicing|ecommerce-system-integrations|linnworks|linnacademy'

/** Articles that once had an address without their category. */
const moved = {
  'ecommerce-system-integrations': [
    'optimizing-your-ebay-store-with-comprehensive-audit-services',
    'what-can-amazon-virtual-assistants-help-you-scale-up-your-business',
    'ai-powered-personalization-in-magento-how-to-boost-conversions-in-2024',
    'enhancing-e-commerce-platforms-shopify-magento-and-woocommerce-development',
    'ecommerce-helpdesk-how-does-it-work-why-is-it-so-crucial',
  ],
  'uae-e-invoicing': ['e-invoicing-in-the-uae-why-it-is-becoming-mandatory'],
}

/** Articles without a text, and second copies of an article: their address leads to the page on that subject, and no list shows them. */
export const replacedArticles: Record<string, string> = {
  hyperstock: routes.hyperstockInventoryManagement,
  'linnworks-custom': routes.linnworksDeveloperServices,
  rishvi: routes.aboutUs,
  'simple-ways-to-increase-motivation-at-workplace': '/ecommerce-system-integrations/10-simple-ways-to-increase-motivation-at-workplace/',
  'how-to-rank-higher-get-your-listings-seen-in-ebay-search': '/ecommerce-system-integrations/how-to-rank-higher-and-get-your-listings-seen-in-ebay-search/',
  'whats-can-amazon-virtual-assistants-help-you-scale-up-your-business': '/ecommerce-system-integrations/what-can-amazon-virtual-assistants-help-you-scale-up-your-business/',
}

/** Old addresses of the WordPress site and the page that has their content now. */
export const redirects = [
  { source: `/category/:id(${categories})/feed`, destination: '/category/:id/' },
  { source: `/category/:id(${categories})/page/1`, destination: '/category/:id/' },
  // Every other address under /category/
  { source: '/category', destination: routes.blog },
  { source: `/category/:id((?!(?:${categories})(?:/|$))[^/]+)/:rest*`, destination: routes.blog },
  { source: '/author/:rest*', destination: routes.blog },
  { source: '/blog/:page(\\d+)', destination: routes.blog },
  { source: '/blog/page/1', destination: routes.blog },
  { source: '/docs-category/:rest*', destination: routes.docs },
  { source: '/docs/:slug([\\w-]+)\\.md', destination: `${routes.docs}:slug/` },
  { source: '/contact', destination: routes.contactUs },
  { source: '/sitemap_index.xml', destination: '/sitemap.xml' },
  // Duplicate republished articles removed; keep the original clean URLs
  {
    source: '/ecommerce-system-integrations/tips-to-take-control-of-your-customer-service-2',
    destination: '/ecommerce-system-integrations/tips-to-take-control-of-your-customer-service/',
  },
  {
    source: '/ecommerce-system-integrations/customer-service-statistics-you-must-know-2',
    destination: '/ecommerce-system-integrations/customer-service-statistics-you-must-know/',
  },
  ...Object.entries(moved).flatMap(([section, slugs]) =>
    slugs.map(slug => ({ source: `/${slug}`, destination: `/${section}/${slug}/` })),
  ),
  ...Object.entries(replacedArticles).map(([slug, destination]) => ({ source: `/ecommerce-system-integrations/${slug}`, destination })),
].map(redirect => ({ ...redirect, permanent: true }))
