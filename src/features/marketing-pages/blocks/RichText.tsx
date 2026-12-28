import { ContentLink } from '@/shared/components/ui/ContentLink'
import { keepWhole } from '@/shared/lib/keepWhole'

/** Shows the words between ** and ** in bold and [words](/about-us/) as a link. */
export function RichText({ children }: { children: string }) {
  return children.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/).map((part, i) => {
    if (i % 2 === 0) return keepWhole(part)
    const [, words = '', href] = /^\[(.+)\]\((.+)\)$/.exec(part) ?? []
    return href ? (
      <ContentLink key={i} href={href}>
        {words}
      </ContentLink>
    ) : (
      <strong key={i}>{keepWhole(part.slice(2, -2))}</strong>
    )
  })
}
