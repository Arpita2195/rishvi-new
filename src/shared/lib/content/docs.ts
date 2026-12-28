import { readdir } from 'node:fs/promises'
import path from 'node:path'
import type { MDXContent } from 'mdx/types'
import { z } from 'zod'
import { formatDate } from './formatDate'

/** What the header of every file in content/docs/ must hold. A mistake there stops the build. */
const detailsSchema = z.strictObject({
  title: z.string().min(1),
  /** The title for search engines and the browser tab. */
  seoTitle: z.string().min(1),
  description: z.string().min(1),
  updated: z.iso.date(),
  /** Pages with the same category are listed together. */
  category: z.string().min(1),
  /** The place in that list. */
  order: z.number(),
  /** A drawing beside the title, from OdooScenes. */
  scene: z.enum(['implementation', 'customization', 'integration', 'migration', 'training', 'consulting']).optional(),
})

export interface Doc extends z.infer<typeof detailsSchema> {
  slug: string
  href: string
  /** Like "December 5, 2026". */
  updatedLabel: string
  Content: MDXContent
}

const folder = path.join(process.cwd(), 'content', 'docs')

async function loadDoc(slug: string): Promise<Doc> {
  const file = await import(`../../../../content/docs/${slug}.mdx`)
  const details = detailsSchema.parse(file.frontmatter)
  return {
    ...details,
    slug,
    href: `/docs/${slug}/`,
    updatedLabel: formatDate(details.updated),
    Content: file.default,
  }
}

/** All documentation pages, by category and in their order there. */
export async function getDocs(): Promise<Doc[]> {
  const files = (await readdir(folder)).filter(name => name.endsWith('.mdx'))
  const docs = await Promise.all(files.map(name => loadDoc(name.slice(0, -'.mdx'.length))))
  return docs.sort((a, b) => a.category.localeCompare(b.category) || a.order - b.order)
}

export async function getDoc(slug: string): Promise<Doc | undefined> {
  return (await getDocs()).find(doc => doc.slug === slug)
}
