import { Children, Fragment, isValidElement, type ReactElement, type ReactNode } from 'react'

export interface Heading {
  id: string
  text: string
  level: 2 | 3
}

export type Block = ReactElement<{ children?: ReactNode }>

/** A heading with everything up to the next one. */
export interface ContentSection extends Heading {
  /** The heading as written, with its links. */
  title: ReactNode
  blocks: Block[]
}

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

/** Splits the text of an MDX file at its headings (## and ### in the file). */
export function readSections(content: ReactNode): { intro: Block[]; sections: ContentSection[] } {
  // MDX puts everything in one fragment
  const root = isValidElement<{ children?: ReactNode }>(content) && content.type === Fragment ? content.props.children : content
  const intro: Block[] = []
  const sections: ContentSection[] = []
  const used = new Map<string, number>()

  for (const block of Children.toArray(root)) {
    // Line breaks between the blocks
    if (!isValidElement<{ children?: ReactNode }>(block)) continue
    if (block.type === 'h2' || block.type === 'h3') {
      const text = textOf(block)
      const slug = slugify(text)
      const count = (used.get(slug) ?? 0) + 1
      used.set(slug, count)
      // Some articles use a heading twice
      sections.push({ id: count > 1 ? `${slug}-${count}` : slug, text, title: block.props.children, level: block.type === 'h2' ? 2 : 3, blocks: [] })
    } else {
      const section = sections.at(-1)
      ;(section ? section.blocks : intro).push(block)
    }
  }
  return { intro, sections }
}
