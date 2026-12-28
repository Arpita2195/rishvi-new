import { BuildOnScroll } from '@/shared/components/ui/BuildOnScroll'
import { drawings, type DrawingName } from '../drawings'

/** A drawing that builds up with the scroll. */
export function Drawing({ name, className }: { name: DrawingName; className?: string }) {
  const Scene = drawings[name]
  return (
    <BuildOnScroll className={className}>
      <Scene />
    </BuildOnScroll>
  )
}
