import type { ReactElement, ReactNode } from 'react'

export interface Heading {
  id: string
  text: string
  level: 2 | 3
}

export type Block = ReactElement<{ children?: ReactNode }>

/** A heading of the article with everything up to the next one. */
export interface ArticleSection extends Heading {
  blocks: Block[]
}
