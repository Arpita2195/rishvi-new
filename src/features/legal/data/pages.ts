import type { MDXContent } from 'mdx/types'
import CookiePolicy from './cookie-policy.mdx'
import DataProcessingAgreement from './data-processing-agreement.mdx'
import PrivacyPolicy from './privacy-policy.mdx'
import TermsConditions from './terms-conditions.mdx'

interface LegalDocument {
  title: string
  /** A longer title above the text, where the live page has one. */
  heading?: string
  Content: MDXContent
}

export const legalPages = {
  'privacy-policy': {
    title: 'Privacy Policy',
    heading: 'Privacy, Data Processing and Artificial Intelligence Policy',
    Content: PrivacyPolicy,
  },
  'terms-conditions': { title: 'Terms & Conditions', Content: TermsConditions },
  'cookie-policy': { title: 'Cookie Policy', Content: CookiePolicy },
  'data-processing-agreement': { title: 'Data Processing Agreement', Content: DataProcessingAgreement },
} as const satisfies Record<string, LegalDocument>

export type LegalSlug = keyof typeof legalPages

export const contentsTitle = 'Table of Contents'
