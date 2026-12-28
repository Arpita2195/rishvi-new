import type { RoutePath } from '@/shared/config/routes'
import type { Testimonial } from '@/shared/config/testimonials'
import type { TextItem } from '@/shared/types/content'
import type { DrawingName } from './drawings'

/** Text in which **these words** are bold, so a long paragraph can be skimmed. */
type RichString = string

/** A text without a title, with its drawing. */
interface PictureItem {
  text: RichString
  drawing: DrawingName
}

interface Intro {
  /** The small label above the heading. */
  kicker?: string
  heading: string
}

/** Text beside a drawing. */
export interface SplitBlock extends Intro {
  type: 'split'
  paragraphs?: readonly RichString[]
  /** Points with a tick, after the paragraphs. */
  points?: readonly RichString[]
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

/** A numbered path with a drawing at each step, down the page or side by side. */
export interface StepsBlock extends Intro {
  type: 'steps'
  items: readonly (TextItem & { drawing: DrawingName })[]
  row?: boolean
}

/** Short reasons and a drawing in a dark panel. */
export interface ReasonsBlock extends Intro {
  type: 'reasons'
  lead: string
  points: readonly string[]
  drawing: DrawingName
}

/** Texts in tiles of different sizes, each with its scene. Made for eight. */
export interface BentoBlock extends Intro {
  type: 'bento'
  items: readonly PictureItem[]
}

/** Many short points in one panel beside a drawing. */
export interface ChecklistBlock extends Intro {
  type: 'checklist'
  items: readonly string[]
  drawing: DrawingName
}

/** Numbered cards with a picture beside the text; the picture changes sides from row to row. */
export interface PicturesBlock extends Intro {
  type: 'pictures'
  items: readonly PictureItem[]
}

/** Six services around a drawn store that has one part for each of them. */
export interface StoreMapBlock extends Intro {
  type: 'storeMap'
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
  | BentoBlock
  | ChecklistBlock
  | PicturesBlock
  | StoreMapBlock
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
