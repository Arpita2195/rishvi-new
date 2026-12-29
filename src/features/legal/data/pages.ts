import type { MDXContent } from 'mdx/types'
import CookiePolicy from './cookie-policy.mdx'
import DataProcessingAgreement from './data-processing-agreement.mdx'
import ExpenseTrackerPrivacy from './expense-tracker-privacy-policy.mdx'
import ExpenseTrackerTerms from './expense-tracker-terms-conditions.mdx'
import HabitFlowPrivacy from './habitflow-privacy-policy.mdx'
import HabitFlowTerms from './habitflow-terms-of-use.mdx'
import PrivacyPolicy from './privacy-policy.mdx'
import TermsConditions from './terms-conditions.mdx'
import TracbluPrivacy from './tracblu-privacy-policy.mdx'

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
  'habitflow-privacy-policy': { title: 'HabitFlow Privacy Policy', Content: HabitFlowPrivacy },
  'habitflow-terms-of-use': { title: 'HabitFlow Terms of Use', Content: HabitFlowTerms },
  'expense-tracker-privacy-policy': { title: 'Expense Tracker Privacy Policy', Content: ExpenseTrackerPrivacy },
  'expense-tracker-terms-conditions': { title: 'Expense Tracker Terms & Conditions', Content: ExpenseTrackerTerms },
  'tracblu-privacy-policy': { title: 'Tracblu Privacy Policy', Content: TracbluPrivacy },
} as const satisfies Record<string, LegalDocument>

export type LegalSlug = keyof typeof legalPages

export const contentsTitle = 'Table of Contents'
