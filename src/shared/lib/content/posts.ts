import { existsSync } from 'node:fs'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import type { MDXContent } from 'mdx/types'
import { z } from 'zod'
import type { NewsItem } from '@/shared/components/sections/News'
import { replacedArticles } from '@/shared/config/redirects'
import { formatDate } from './formatDate'

/** What the header of every file in content/posts/ must hold. A mistake there stops the build. */
const detailsSchema = z.strictObject({
  title: z.string().min(1),
  /** The title for search engines and the browser tab. */
  seoTitle: z.string().min(1),
  description: z.string().min(1),
  date: z.iso.date(),
  category: z.string().min(1),
  /** The text on the card. */
  excerpt: z.string().min(1),
  /** Path in public/ without the extension: a .webp and a .jpg of 1200 by 675 pixels. A few old articles have none. */
  image: z.string().startsWith('/posts/').optional(),
})

export interface Post extends z.infer<typeof detailsSchema> {
  /** The folder in content/posts/ and the first part of the address. */
  section: string
  slug: string
  href: string
  /** Like "January 27, 2026". */
  dateLabel: string
  minutes: number
  Content: MDXContent
}

const folder = path.join(process.cwd(), 'content', 'posts')
const WORDS_PER_MINUTE = 220

async function loadPost(section: string, slug: string): Promise<Post> {
  const [source, file] = await Promise.all([
    readFile(path.join(folder, section, `${slug}.mdx`), 'utf8'),
    import(`../../../../content/posts/${section}/${slug}.mdx`),
  ])
  const details = detailsSchema.parse(file.frontmatter)
  const words = source.replace(/^---[\s\S]*?\n---/, '').match(/[\p{L}\p{N}][^\s]*/gu)?.length ?? 0

  return {
    ...details,
    section,
    slug,
    href: `/${section}/${slug}/`,
    dateLabel: formatDate(details.date),
    minutes: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)),
    Content: file.default,
  }
}

async function loadPosts(): Promise<Post[]> {
  const entries = await readdir(folder, { recursive: true, withFileTypes: true })
  const posts = await Promise.all(
    entries
      .filter(entry => entry.isFile() && entry.name.endsWith('.mdx') && !(entry.name.slice(0, -'.mdx'.length) in replacedArticles))
      .map(entry => loadPost(path.basename(entry.parentPath), entry.name.slice(0, -'.mdx'.length))),
  )
  return posts.sort((a, b) => b.date.localeCompare(a.date))
}

let built: Promise<Post[]> | undefined

/** All articles, or those of one section, newest first. */
export async function getPosts(section?: string): Promise<Post[]> {
  // A build reads the files once, not again for every page; while developing they are read fresh
  const posts = await (process.env.NODE_ENV === 'production' ? (built ??= loadPosts()) : loadPosts())
  return posts.filter(post => !section || post.section === section)
}

export async function getPost(section: string, slug: string): Promise<Post | undefined> {
  return (await getPosts(section)).find(post => post.slug === slug)
}

/** Whether an address like /odoo/my-article/ is an article in this app. */
export function isPost(href: string): boolean {
  const [, section, slug] = /^\/([\w-]+)\/([\w-]+)\/$/.exec(href) ?? []
  return Boolean(slug) && existsSync(path.join(folder, section, `${slug}.mdx`))
}

/** An article as a card for the News section. */
export function postCard({ title, excerpt, href, image, dateLabel }: Post): NewsItem {
  return { title, excerpt, href, picture: image ? { src: image, alt: title } : undefined, date: dateLabel }
}
