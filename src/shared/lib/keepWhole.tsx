import { Children, type ReactNode } from 'react'

const words = (text: string) =>
  text.split(/(\S*\w-\w\S*|\S+\u00a0\S+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whole">
        {part}
      </span>
    ) : (
      part
    ),
  )

/** Keeps words with a hyphen, like e-commerce, and words joined by a hard space on one line. Elements in the content stay as they are. */
export function keepWhole(content: ReactNode): ReactNode {
  if (typeof content === 'string') return words(content)
  return Children.map(content, part => (typeof part === 'string' ? words(part) : part))
}
