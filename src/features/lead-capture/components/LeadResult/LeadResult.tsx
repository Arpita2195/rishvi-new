import { Banner } from '@/shared/components/sections/Banner'
import { Button } from '@/shared/components/ui/Button'
import { routes } from '@/shared/config/routes'
import { auditText } from '../../data/audit'
import { careerText } from '../../data/career'
import { contactText } from '../../data/contact'
import { leadText } from '../../data/lead'
import { DirectContact } from '../DirectContact'
import styles from './LeadResult.module.css'

const forms = {
  contact: { text: contactText, page: { label: 'Contact Us', href: routes.contactUs } },
  career: { text: careerText, page: { label: 'Career', href: routes.career } },
  audit: { text: auditText, page: { label: 'Linnworks Efficiency Audit', href: routes.linnworksEfficiencyAudit } },
}

/** What happened to a sent form; only visitors without JavaScript come here. */
export function LeadResult({ form, sent }: { form: keyof typeof forms; sent: boolean }) {
  const { text, page } = forms[form]
  return (
    <>
      <Banner title={sent ? text.sentHeading : text.failedHeading} trail={[page]} />
      <section aria-label={page.label}>
        <div className={`wrap ${styles.box}`}>
          <p className={styles.text}>{sent ? text.sentText : leadText.failedBack}</p>
          {sent ? <Button href={routes.home}>Go to homepage</Button> : <DirectContact />}
        </div>
      </section>
    </>
  )
}
