import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { articleMetadata, ArticlePage } from '@/features/blog'
import {
  AppPage,
  channelPages,
  integrationPages,
  MacroPage,
  macroPages,
  onScreenPages,
  ScriptPage,
  scriptPages,
  solutionPages,
} from '@/features/linnworks'
import { routes } from '@/shared/config/routes'
import { getPost, getPosts } from '@/shared/lib/content'

/** The pages that share one layout, under the category each belongs to. */
const categories = [
  { label: 'Shipping Integration', href: routes.shippingIntegrations, pages: integrationPages },
  { label: 'On Screen Automation', href: routes.onScreenAutomation, pages: onScreenPages },
  { label: 'Channel Integrations', href: routes.channelIntegrations, pages: channelPages },
]

// Only the pages listed here exist; any other address is a 404
export const dynamicParams = false

export async function generateStaticParams() {
  const apps = categories.flatMap(category => category.pages)
  const posts = (await getPosts()).filter(({ section }) => section === 'linnworks')
  return [...macroPages, ...scriptPages, ...apps, ...solutionPages, ...posts].map(({ slug }) => ({ slug }))
}

type Props = { params: Promise<{ slug: string }> }

async function findPage({ params }: Props) {
  const { slug } = await params
  const macro = macroPages.find(page => page.slug === slug)
  if (macro) return { meta: macro, content: <MacroPage page={macro} /> }
  const script = scriptPages.find(page => page.slug === slug)
  if (script) return { meta: script, content: <ScriptPage page={script} /> }
  const solution = solutionPages.find(page => page.slug === slug)
  if (solution) return { meta: solution, content: solution.content }
  for (const { label, href, pages } of categories) {
    const page = pages.find(app => app.slug === slug)
    if (page) return { meta: page, content: <AppPage page={page} category={{ label, href }} /> }
  }
  notFound()
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const post = await getPost('linnworks', (await props.params).slug)
  if (post) return articleMetadata(post)
  const { meta } = await findPage(props)
  return { title: meta.metaTitle, description: meta.metaDescription }
}

export default async function Page(props: Props) {
  const post = await getPost('linnworks', (await props.params).slug)
  if (post) return <ArticlePage post={post} />
  return (await findPage(props)).content
}
