export interface FaqItem {
  question: string
  answer: string
  /** A list after the answer. */
  points?: readonly string[]
}
