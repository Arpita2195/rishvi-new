import { people, Person } from './Person'

interface PortraitProps {
  /** Id of the clip path; must be unique on the page. */
  id: string
  who: keyof typeof people
  x: number
  y: number
  r: number
}

/** Head and shoulders of a person in a round frame. */
export function Portrait({ id, who, x, y, r }: PortraitProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 50})`}>
      <clipPath id={id}>
        <circle r="50" />
      </clipPath>
      <circle r="50" fill="var(--violet-soft)" />
      <g clipPath={`url(#${id})`}>
        <g transform="translate(0 -5) scale(0.8)">
          <Person look={people[who]} />
        </g>
      </g>
    </g>
  )
}
