import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { routes } from '@/shared/config/routes'
import { ScriptReportVisual } from './components/HeroVisual'
import { ScriptReport } from './components/ScriptReport'
import { ScriptIntro } from './components/ScriptReport/ScriptIntro'
import type { ScriptPageData } from './linnworks.types'

const parents = [
  { label: 'Linnworks', href: routes.linnworks },
  { label: 'Custom Scripts', href: routes.customScripts },
]

export function ScriptPage({ page }: { page: ScriptPageData }) {
  return (
    <>
      <Banner title={page.name} trail={parents} />
      <ScriptIntro page={page} visual={<ScriptReportVisual page={page} />} />
      <ScriptReport page={page} />
      <Cta heading="Need This Linnworks Report With Other Columns?" />
    </>
  )
}
