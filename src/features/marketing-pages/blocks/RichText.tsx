/** Shows the words between ** and ** in bold. */
export function RichText({ children }: { children: string }) {
  return children.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))
}
