import { ArrowRight, Bot, Boxes, PackageCheck, Ruler, ScanLine, Split, Store, Truck, Workflow } from 'lucide-react'
import type { CSSProperties } from 'react'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref } from '@/shared/config/routes'
import { keepWhole } from '@/shared/lib/keepWhole'
import { products } from '../../data/products'
import styles from './Products.module.css'
import { ProductsMotion } from './ProductsMotion'
import { ProductsScreen } from './ProductsScreen'

const ICONS = {
  ship: PackageCheck,
  stock: Boxes,
  shop: Store,
  phone: ScanLine,
  agent: Bot,
  split: Split,
  truck: Truck,
  measure: Ruler,
  rules: Workflow,
}

/** The products as a folding screen of photos: one part is open, the others are folded beside it (below it on phones). */
export function Products() {
  return (
    <ProductsMotion className={styles.section} aria-labelledby="products-heading">
      <div className="wrap">
        <SectionIntro
          id="products-heading"
          kicker="OUR PRODUCT ECOSYSTEM"
          heading="Apps and Automation for Linnworks"
          lead="Manage stock from a phone, compare shipping costs, run a shop till and ask questions about your orders, all with your Linnworks data."
          centered
        />
      </div>
      <ProductsScreen
        items={products.map(({ id, title, tag, description, href, icon, focus, picture }) => {
          const Icon = ICONS[icon]
          return {
            id,
            title,
            icon: <Icon size={22} strokeWidth={1.9} aria-hidden="true" />,
            photo: <img className={styles.photo} {...picture} style={{ '--focus': `${focus}%` } as CSSProperties} loading="lazy" decoding="async" />,
            text: (
              <>
                <div>
                  <span className={styles.tag}>{tag}</span>
                  <h3>{title}</h3>
                  <p>{keepWhole(description)}</p>
                </div>
                <a className={styles.link} href={pageHref(href)} aria-label={`Explore ${title}`}>
                  Explore Product
                  <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
                </a>
              </>
            ),
          }
        })}
      />
    </ProductsMotion>
  )
}
