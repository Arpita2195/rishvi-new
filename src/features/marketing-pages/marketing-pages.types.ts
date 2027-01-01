import type { NewsItem } from '@/shared/components/sections/News'
import type { ModelName } from '@/shared/components/ui/CornerModel'
import type { RoutePath } from '@/shared/config/routes'
import type { Testimonial } from '@/shared/config/testimonials'
import type { FaqItem } from '@/shared/types/common'
import type { TextItem } from '@/shared/types/content'
import type { GroupName } from './data/groups'
import type { DrawingName } from './drawings'

/** Text in which **these words** are bold, so a long paragraph can be skimmed, and [these](/about-us/) are a link. */
type RichString = string

/** A photo or a screen from public/, in place of a drawing. */
export interface Picture {
  src: string
  alt: string
  width: number
  height: number
}

/** A text without a title, with its drawing. */
interface PictureItem {
  text: RichString
  drawing: DrawingName
}

export interface ButtonLink {
  label: string
  /** A page, a full address, or #id for a place on this page. */
  href: string
}

interface Intro {
  /** On white, also where a tint would be next: beside a section that has its own. */
  plain?: boolean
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
  button?: ButtonLink
  /** Shows the form that the route passes in. */
  form?: true
  /** Short facts in one line under the text and the drawing. */
  facts?: readonly string[]
  /** A sentence after the points. */
  note?: string
  /** Points with a title and a text, in place of short ones. */
  items?: readonly TextItem[]
  drawing: DrawingName | Picture
  /** For screen readers, when the drawing shows words or logos. */
  drawingText?: string
  /** More room for a drawing with words in it. */
  wideDrawing?: boolean
  /** The drawing on the left. */
  flip?: boolean
  /** Id of the section, for a button that scrolls to it. */
  anchor?: string
}

/** Points on both sides of a drawing that has one area per point. */
export interface SpotlightBlock extends Intro {
  type: 'spotlight'
  lead: string
  drawing: DrawingName
  items: readonly TextItem[]
}

/** A numbered path with a drawing at each step, down the page or side by side. */
export interface StepsBlock extends Intro {
  type: 'steps'
  items: readonly (TextItem & { drawing: DrawingName })[]
  /** low: with small drawings. */
  row?: true | 'low'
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

/** Services with a drawing each, in tiles of different sizes. Made for two, four, six or seven. */
export interface MosaicBlock extends Partial<Intro> {
  type: 'mosaic'
  lead?: string
  items: readonly (TextItem & { drawing: DrawingName | Picture })[]
}

/** The cards of the five shop and website platforms. */
export interface PlatformsBlock extends Intro {
  type: 'platforms'
}

/** The way to the other pages of a group, at the end of a page. */
export interface OthersBlock {
  type: 'others'
  group: GroupName
  /** In place of the name of the group. */
  heading?: string
}

/** A longer text in two parts: the first beside its drawing, the second in a light panel with its own. */
export interface StoryBlock extends Intro {
  type: 'story'
  parts: readonly [StoryPart, StoryPart]
  /** The first drawing on the left, the second on the right. */
  flip?: boolean
}

interface StoryPart {
  paragraphs: readonly RichString[]
  drawing: DrawingName | Picture
}

/** Two texts of the same length, each under its drawing. */
export interface DuoBlock extends Intro {
  type: 'duo'
  items: readonly [PictureItem, PictureItem]
}

/** A wide drawing on a stage; under it a short text and a longer one. */
export interface StageBlock extends Intro {
  type: 'stage'
  drawing: DrawingName
  texts: readonly [RichString, RichString]
}

/** An intro beside a drawing, one large feature with its points, and four small ones. */
export interface FeaturedBlock extends Intro {
  type: 'featured'
  lead: string
  drawing: DrawingName
  main: TextItem & { more: string; drawing: DrawingName; listTitle: string; points: readonly string[]; link: ButtonLink }
  items: readonly (TextItem & { drawing: DrawingName; link: ButtonLink })[]
}

/** The pages of a group as stations on one line, each with a text and a link. Made for five. */
export interface LineBlock extends Intro {
  type: 'line'
  group: Exclude<GroupName, 'services'>
}

/** Signs of a problem beside a drawing that has one part for each of them. */
export interface SignsBlock extends Intro {
  type: 'signs'
  lead: string
  drawing: DrawingName
  /** The sentence above the signs. */
  question: string
  items: readonly string[]
  /** The sentence under them. */
  result: string
  button?: ButtonLink
}

/** Texts on one sheet, ticked off with the scroll. */
export interface ReportBlock extends Intro {
  type: 'report'
  lead: string
  items: readonly TextItem[]
  button: ButtonLink
  note: string
}

/** Many services with a small drawing each. Made for eleven (four, three and four in a row) or six. */
export interface ServicesBlock extends Intro {
  type: 'services'
  lead: string
  items: readonly (TextItem & { drawing: DrawingName })[]
}

/** A table with two sides. */
export interface CompareBlock extends Intro {
  type: 'compare'
  before: string
  after: string
  rows: readonly (readonly [before: string, after: string])[]
}

export interface FaqBlock {
  type: 'faq'
  /** On white, where the section before or after it is light. */
  plain?: true
  intro: { kicker?: string; heading: string; lead?: string }
  items: readonly FaqItem[]
  /** The person who asks. */
  who: 'maya' | 'sam' | 'lena' | 'noah'
}

/** Dates along a road that fills with the scroll. Made for four. */
export interface RoadBlock extends Intro {
  type: 'road'
  lead: string
  stops: readonly {
    title: string
    mark: 'start' | 'large' | 'small' | 'government'
    /** Like "Annual Revenue:" and "Above AED 50 Million". */
    facts: readonly (readonly [label: string, value: string])[]
    text?: string
  }[]
  /** The sentence under the road. */
  quote: string
  button: ButtonLink
}

/** Dates on steps that lead up to the last one. Made for four. */
export interface ClimbBlock extends Intro {
  type: 'climb'
  lead: string
  steps: readonly (TextItem & { date: string })[]
  anchor?: string
}

/** Bars that compare two things in several measures. */
export interface ChartBlock extends Intro {
  type: 'chart'
  lead: string
  /** The two things. */
  names: readonly [string, string]
  measures: readonly { name: string; values: readonly [number, number] }[]
  /** The end of the scale. */
  max: number
}

/** The way of an e-invoice from corner to corner. */
export interface CornersBlock extends Intro {
  type: 'corners'
  lead: string
  model: ModelName
}

/** A call to action in a coloured band. */
export interface BandBlock extends Intro {
  type: 'band'
  text: string
  button: ButtonLink
}

/** The certificates of the company, with the text of the homepage or their own. */
export interface CertificationBlock {
  type: 'certification'
  intro?: { heading: string; lead: string }
  logosOnly?: boolean
}

/** Article cards: the three newest of a folder in content/posts/, or the ones given here. */
export interface NewsBlock {
  type: 'news'
  intro: { kicker?: string; heading: string; lead?: string }
  from: string | readonly NewsItem[]
  /** Every article of the folder. */
  all?: boolean
}

/** The band with the numbers of the company. */
export interface StatsBlock {
  type: 'stats'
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
  | StoryBlock
  | DuoBlock
  | StageBlock
  | FeaturedBlock
  | LineBlock
  | SignsBlock
  | ReportBlock
  | ServicesBlock
  | CompareBlock
  | RoadBlock
  | ClimbBlock
  | ChartBlock
  | CornersBlock
  | BandBlock
  | CertificationBlock
  | NewsBlock
  | FaqBlock
  | StatsBlock
  | TestimonialsBlock

/** One page: what search engines see, the title and the blocks in page order. */
export interface MarketingPage {
  path: RoutePath
  seoTitle: string
  description: string
  title: string
  /** A drawing under the title, on the lower edge of the banner. */
  bannerDrawing?: DrawingName
  /** For a page that opens with its message and a drawing instead of only its title. */
  hero?: { label: string; heading: string; lead: string; buttons: readonly ButtonLink[]; drawing: DrawingName; drawingText?: string }
  /** The original of this text, if that is on another website. */
  canonical?: string
  /** The page above this one, for the breadcrumb. */
  parent?: { label: string; path: RoutePath }
  blocks: readonly Block[]
  /** The heading of the closing banner. */
  ctaHeading?: string
  /** The live page does not end with the closing banner. */
  noCta?: boolean
}
