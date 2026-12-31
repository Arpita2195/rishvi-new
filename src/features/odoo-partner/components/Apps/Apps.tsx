import {
  BadgePoundSterling,
  Boxes,
  CalendarCheck,
  Contact,
  Database,
  Factory,
  Globe,
  Handshake,
  Headset,
  IdCard,
  ShoppingBag,
  ShoppingCart,
  Store,
  type LucideIcon,
} from 'lucide-react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import { apps } from '../../data/journey'
import styles from './Apps.module.css'

/** Three, four and five in a row, from the top of the pile to its foot */
const items: readonly { name: string; Icon: LucideIcon }[] = [
  { name: 'Odoo Accounting', Icon: BadgePoundSterling },
  { name: 'Odoo Inventory', Icon: Boxes },
  { name: 'Odoo Sales', Icon: Handshake },
  { name: 'Odoo Purchase', Icon: ShoppingCart },
  { name: 'Odoo CRM', Icon: Contact },
  { name: 'Odoo Manufacturing', Icon: Factory },
  { name: 'Odoo eCommerce', Icon: ShoppingBag },
  { name: 'Odoo Point of Sale', Icon: Store },
  { name: 'Odoo Helpdesk', Icon: Headset },
  { name: 'Odoo Project', Icon: CalendarCheck },
  { name: 'Odoo Employees', Icon: IdCard },
  { name: 'Odoo Website', Icon: Globe },
]

/** The apps as building blocks on one database. */
export function Apps() {
  return (
    <RevealSection className={styles.section} aria-labelledby="apps-heading">
      <div className={cx('wrap', styles.grid)}>
        <SectionIntro id="apps-heading" kicker={apps.kicker} heading={apps.heading} lead={apps.lead} />
        <div>
          <ul className={styles.blocks}>
            {items.map(({ name, Icon }, i) => (
              // The foot of the pile comes first
              <li key={name} className={styles.block} data-motion="reveal" data-delay={((items.length - 1 - i) * 0.05).toFixed(2)}>
                <span className={styles.icon}>
                  <Icon size={23} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span className={styles.name}>{keepWhole(name)}</span>
              </li>
            ))}
          </ul>
          <p className={styles.base}>
            <Database size={20} strokeWidth={2} aria-hidden="true" />
            <span>{apps.base}</span>
          </p>
        </div>
      </div>
    </RevealSection>
  )
}
