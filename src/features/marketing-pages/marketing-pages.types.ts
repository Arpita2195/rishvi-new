import type { RoutePath } from '@/shared/config/routes'
import type { Testimonial } from '@/shared/config/testimonials'
import type { TextItem } from '@/shared/types/content'
import type { DrawingName } from './drawings'

interface Intro {
  /** The small label above the heading. */
  kicker?: string
  heading: string
}

/** Text beside a drawing. */
export interface SplitBlock extends Intro {
  type: 'split'
  paragraphs?: readonly string[]
  /** Points with a tick, after the paragraphs. */
  points?: readonly string[]
  drawing: DrawingName
  /** The drawing on the left. */
  flip?: boolean
}

/** Points on both sides of the drawn shop admin. The drawing has one area per point. */
export interface SpotlightBlock extends Intro {
  type: 'spotlight'
  lead: string
  items: readonly TextItem[]
}

/** A numbered path, down the page or side by side. */
export interface StepsBlock extends Intro {
  type: 'steps'
  items: readonly TextItem[]
  row?: boolean
}

/** Short reasons in a dark panel. */
export interface ReasonsBlock extends Intro {
  type: 'reasons'
  lead: string
  points: readonly string[]
}

/** Several paragraphs in two columns with a small drawing. */
export interface ReadingBlock extends Intro {
  type: 'reading'
  paragraphs: readonly string[]
  drawing: DrawingName
}

/** Many short points in one panel. */
export interface ChecklistBlock extends Intro {
  type: 'checklist'
  items: readonly string[]
}

/** Numbered texts without titles. */
export interface NumbersBlock extends Intro {
  type: 'numbers'
  items: readonly string[]
}

/** Services as the fields of one table. */
export interface TableBlock extends Intro {
  type: 'table'
  items: readonly TextItem[]
}

/** Services with a drawing each, in tiles of different sizes. Made for seven. */
export interface MosaicBlock extends Intro {
  type: 'mosaic'
  lead: string
  items: readonly (TextItem & { drawing: DrawingName })[]
}

/** The cards of the five shop and website platforms. */
export interface PlatformsBlock extends Intro {
  type: 'platforms'
}

/** The other platforms, at the end of a platform page. */
export interface OthersBlock {
  type: 'others'
}

export interface TestimonialsBlock {
  type: 'testimonials'
  items: readonly Testimonial[]
}

export type Block =
  | SplitBlock
  | SpotlightBlock
  | StepsBlock
  | ReasonsBlock
  | ReadingBlock
  | ChecklistBlock
  | NumbersBlock
  | TableBlock
  | MosaicBlock
  | PlatformsBlock
  | OthersBlock
  | TestimonialsBlock

/** One page: what search engines see, the title and the blocks in page order. */
export interface MarketingPage {
  path: RoutePath
  seoTitle: string
  description: string
  title: string
  /** The page above this one, for the breadcrumb. */
  parent?: { label: string; path: RoutePath }
  blocks: readonly Block[]
}
