export interface Picture {
  src: string
  width: number
  height: number
  alt: string
  /** The same picture in other widths, for a place where small text has to stay sharp. */
  srcSet?: string
  sizes?: string
}

/** A heading with one sentence, or several that are shown as a list. */
export interface Feature {
  title: string
  points: string[]
  /** A line before the points, and one after them. */
  lead?: string
  after?: string
}

interface BasePage {
  /** The last part of the address: /linnworks/<slug>/ */
  slug: string
  name: string
  metaTitle: string
  metaDescription: string
  heading: string
  intro: string[]
  /** Left out where the top of the page shows a drawn card instead. */
  images?: Picture[]
  features: Feature[]
  /** Where the app is installed from, in the Linnworks app store. */
  installUrl?: string
}

/** A macro with setup steps and screenshots. */
export interface GuidePage extends BasePage {
  layout: 'guide'
  code?: string
  setup?: string[]
  featuresLead: string
  configureLead: string
  steps: { title: string; text?: string; image: Picture }[]
  usage: Feature[]
}

/** A macro described by what it does and why it helps. */
export interface FeaturePage extends BasePage {
  layout: 'feature'
  featuresHeading: string
  benefitsHeading: string
  benefits: Feature[]
}

export type MacroPageData = GuidePage | FeaturePage


/** A script's page: the report it gives and how to run it. */
export interface ScriptPageData {
  slug: string
  name: string
  metaTitle: string
  metaDescription: string
  code: string
  heading: string
  intro: string[]
  stepsHeading: string
  steps: string[]
  images?: Picture[]
  values: { column: string; description: string }[]
  parameters: string[]
  summary: string
}

/** A piece of a longer guide: words, a short heading, a list or a screenshot. */
export type Block =
  | { text: string }
  | { label: string }
  | { list: string[] }
  | { steps: string[] }
  | { image: Picture }

export interface Topic {
  title: string
  blocks: Block[]
}

export interface Step {
  title: string
  text?: string
  image?: Picture
  blocks?: Block[]
}

interface SectionWords {
  kicker: string
  heading: string
  lead?: string
}

export type GuideSection =
  | (SectionWords & { kind: 'summary' })
  | (SectionWords & { kind: 'topics'; topics: Topic[] })
  | (SectionWords & { kind: 'cards'; items: Feature[]; illustrated?: boolean })
  | (SectionWords & { kind: 'steps'; steps: Step[]; installUrl?: string })

/** A point under the words at the top of a page, which may lead on to other pages. */
export type ListItem = string | { text: string; links: { label: string; href: string }[] }

/** A shipping integration's or on-screen automation's page. */
export interface AppPageData {
  slug: string
  name: string
  metaTitle: string
  metaDescription: string
  kicker: string
  heading: string
  intro: string[]
  /** A short list under the words, with the line that introduces it. */
  listLead?: string
  list?: ListItem[]
  images?: Picture[]
  sections: GuideSection[]
}
