import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { StepPath } from '@/shared/components/ui/StepPath'
import type { StepsBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { Section } from './Section'

export function Steps({ kicker, heading, items, row, ...place }: StepsBlock & Placement) {
  const steps = items.map(({ title, text }) => ({ key: title, title, content: <p>{text}</p> }))
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} centered />
      <StepPath steps={steps} layout={row ? 'row' : 'columns'} />
    </Section>
  )
}
