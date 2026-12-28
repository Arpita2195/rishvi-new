import { CornerModel } from '@/shared/components/ui/CornerModel'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import type { CornersBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { Section } from './Section'

export function Corners({ kicker, heading, lead, model, ...place }: CornersBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} lead={lead} centered />
      <CornerModel name={model} />
    </Section>
  )
}
