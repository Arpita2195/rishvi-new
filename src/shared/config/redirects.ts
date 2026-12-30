import { routes } from './routes'

/** The article lists of WordPress, each now a filter on the Blog page (its folder in content/posts/). */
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

/** Old addresses of the WordPress site and the page that has their content now. */
export const redirects = [
  // #topic-… opens the filter (PostList in features/blog)
  { source: `/category/:id(${categories})/:rest*`, destination: `${routes.blog}#topic-:id` },
  { source: '/category/:rest*', destination: routes.blog },
  { source: '/author/:rest*', destination: routes.blog },
  { source: '/blog/:page(\\d+)', destination: routes.blog },
  { source: '/blog/page/:page(\\d+)', destination: routes.blog },
  { source: '/docs-category/:rest*', destination: routes.docs },
  { source: '/docs/:slug([\\w-]+)\\.md', destination: `${routes.docs}:slug/` },
  { source: '/contact', destination: routes.contactUs },
  { source: '/sitemap_index.xml', destination: '/sitemap.xml' },
  ...Object.entries(moved).flatMap(([section, slugs]) =>
    slugs.map(slug => ({ source: `/${slug}`, destination: `/${section}/${slug}/` })),
  ),
].map(redirect => ({ ...redirect, permanent: true }))
