import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { StepPath } from '@/shared/components/ui/StepPath'
import { keepWhole } from '@/shared/lib/keepWhole'
import type { StepsBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { Drawing } from './Drawing'
import { Section } from './Section'

export function Steps({ kicker, heading, items, row, ...place }: StepsBlock & Placement) {
  const steps = items.map(({ title, text, drawing }) => ({
    key: title,
    title,
    content: <p>{keepWhole(text)}</p>,
    scene: <Drawing name={drawing} />,
  }))
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} centered />
      <StepPath steps={steps} layout={row ? 'row' : 'columns'} low={row === 'low'} />
    </Section>
  )
}
