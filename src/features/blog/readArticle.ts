import { Children, Fragment, isValidElement, type ReactNode } from 'react'
import type { ArticleSection, Block } from './blog.types'

/** The plain words inside an element. */
export function textOf(node: ReactNode): string {
  return Children.toArray(node)
    .map(child => (isValidElement<{ children?: ReactNode }>(child) ? textOf(child.props.children) : String(child)))
    .join('')
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '')
}

/** Splits the article at its headings (## and ### in the file). */
export function readArticle(content: ReactNode): { intro: Block[]; sections: ArticleSection[] } {
  // MDX puts everything in one fragment
  const root = isValidElement<{ children?: ReactNode }>(content) && content.type === Fragment ? content.props.children : content
  const intro: Block[] = []
  const sections: ArticleSection[] = []

  for (const block of Children.toArray(root)) {
    // Line breaks between the blocks
    if (!isValidElement<{ children?: ReactNode }>(block)) continue
    if (block.type === 'h2' || block.type === 'h3') {
      const text = textOf(block)
      sections.push({ id: slugify(text), text, level: block.type === 'h2' ? 2 : 3, blocks: [] })
    } else {
      const section = sections.at(-1)
      ;(section ? section.blocks : intro).push(block)
    }
  }
  return { intro, sections }
}
