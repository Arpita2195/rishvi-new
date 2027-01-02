import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { Faq } from '@/shared/components/sections/Faq'
import { RelatedPages } from '@/shared/components/sections/RelatedPages'
import { routes } from '@/shared/config/routes'
import { BuildOnLoad } from '@/shared/components/ui/BuildOnScroll'
import { FeatureCards } from './components/FeatureCards'
import { GuideIntro } from './components/GuideIntro'
import { SupportDesk } from './components/SupportDesk'
import { SupportPlans } from './components/SupportPlans'
import { support } from './data/support'
import styles from './data/support.module.css'

/** Linnworks technical support: what it is, the two plans, why Rishvi and the questions. */
export function SupportPage() {
  const { title, intro, plans, why, faq } = support

  return (
    <>
      <Banner
        title={title}
        drawing={
          <BuildOnLoad>
            <SupportDesk />
          </BuildOnLoad>
        }
      />
      <GuideIntro
        kicker={intro.kicker}
        heading={intro.heading}
        intro={intro.paragraphs}
        action={intro.action}
        images={intro.images}
      />
      <SupportPlans {...plans} />
      <FeatureCards
        id="why-heading"
        heading={why.heading}
        items={why.items}
        wideDrawing={<img {...why.image} alt={why.image.alt} className={styles.team} loading="lazy" decoding="async" />}
        icons
        tinted
      />
      <Faq intro={faq.intro} items={faq.items} who="lena" plain />
      <RelatedPages of={routes.linnworksTechnicalSupport} />
      <Cta heading="Get Help With Your Linnworks Account" />
    </>
  )
}
