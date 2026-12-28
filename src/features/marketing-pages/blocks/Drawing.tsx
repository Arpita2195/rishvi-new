import { BuildOnLoad, BuildOnScroll } from '@/shared/components/ui/BuildOnScroll'
import { drawings, type DrawingName } from '../drawings'

/** A drawing that builds up with the scroll, or at once when the page opens with it. */
export function Drawing({ name, className, atOnce }: { name: DrawingName; className?: string; atOnce?: boolean }) {
  const Scene = drawings[name]
  const Build = atOnce ? BuildOnLoad : BuildOnScroll
  return (
    <Build className={className}>
      <Scene />
    </Build>
  )
}
