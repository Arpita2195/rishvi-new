import { ArrowRight } from 'lucide-react'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import { products } from '../../data/products'
import styles from './Products.module.css'
import { ProductsMotion } from './ProductsMotion'
import { ProductsStage } from './ProductsStage'

/** The products: a list beside one large picture. On phones and without JavaScript the pictures are a row to swipe. */
export function Products() {
  return (
    <ProductsMotion className={styles.section} aria-labelledby="products-heading">
      <div className="wrap">
        <SectionIntro
          id="products-heading"
          kicker="OUR PRODUCT ECOSYSTEM"
          heading="Explore Our Powerful Products"
          lead="Discover intelligent solutions designed to simplify operations, optimise workflows and accelerate business growth."
          centered
        />
      </div>
      <ProductsStage items={products.map(({ id, title, tag }) => ({ id, title, tag }))}>
        {products.map(({ id, title, tag, description, href, picture: { kind, ...picture } }) => (
          <article key={id} className={styles.product}>
            <div className={cx(styles.frame, styles[kind])}>
              <img {...picture} loading="lazy" />
            </div>
            <div className={styles.body}>
              <div>
                <span className={styles.tag}>{tag}</span>
                <h3>{title}</h3>
                <p>{keepWhole(description)}</p>
              </div>
              <a className={styles.link} href={pageHref(href)} aria-label={`Explore ${title}`}>
                Explore Product
                <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </ProductsStage>
    </ProductsMotion>
  )
}
