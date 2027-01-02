import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { RelatedPages } from '@/shared/components/sections/RelatedPages'
import { routes } from '@/shared/config/routes'
import { ConfigureSteps } from './components/ConfigureSteps'
import { GuideIntro } from './components/GuideIntro'
import { HelpCards } from './components/HelpCards'
import { PhoneStage } from './components/PhoneStage'
import { WatchVideo } from './components/WatchVideo'
import { hyperStock } from './data/apps'

export function HyperStockPage() {
  const { intro, video, install } = hyperStock

  return (
    <>
      <Banner title={hyperStock.name} trail={[{ label: 'Linnworks', href: routes.linnworks }]} />
      <GuideIntro kicker={intro.kicker} heading={intro.heading} intro={[]} list={intro.list} wide visual={<PhoneStage images={[intro.app]} />} />
      {/* The video's own section is light; white keeps it apart from the top of the page */}
      <div style={{ background: '#fff' }}>
        <WatchVideo {...video} />
      </div>
      <ConfigureSteps kicker="Setup Guide" heading={install.heading} lead={install.lead} steps={install.steps} installUrl={install.url} />
      <HelpCards />
      <RelatedPages of={routes.hyperstockInventoryManagement} />
      <Cta heading="Manage Your Linnworks Stock From Your Phone" />
    </>
  )
}
