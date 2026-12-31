import { routes } from '@/shared/config/routes'

/** The address of one page of all articles or of a category, as on WordPress: /category/odoo/page/2/ */
export function listPath(category?: string, page = 1): string {
  const first = category ? `/category/${category}/` : routes.blog
  return page > 1 ? `${first}page/${page}/` : first
}
