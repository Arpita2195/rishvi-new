import { Children, isValidElement, type ReactNode } from 'react'

export interface Item {
  key: string
  /** The bold words an item starts with. */
  title?: ReactNode
  /** The comma or colon right after them. */
  mark: string
  text: ReactNode[]
}

/** The points of a list. "**Title**, text" is split, so the title can stand on its own line. */
export function readItems(list: ReactNode): Item[] {
  return Children.toArray(list)
    .filter(item => isValidElement<{ children?: ReactNode }>(item))
    .map((item, i) => {
      const parts = Children.toArray(item.props.children).filter(part => typeof part !== 'string' || part.trim())
      const [first, ...rest] = parts
      const key = String(i)
      if (!isValidElement<{ children?: ReactNode }>(first) || first.type !== 'strong') return { key, mark: '', text: parts }
      const [next, ...others] = rest
      const [, mark, words] = (typeof next === 'string' && /^([,:]) ([\s\S]*)$/.exec(next)) || []
      return {
        key,
        title: first.props.children,
        mark: mark ?? '',
        text: mark ? [words, ...others] : rest,
      }
    })
}
