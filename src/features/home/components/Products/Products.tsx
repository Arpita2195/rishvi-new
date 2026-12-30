import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import styles from './Products.module.css'
import { ProductShelf } from './ProductShelf'
import { ProductsMotion } from './ProductsMotion'

/** The products stand on a shelf; one of them is open. */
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
      <ProductShelf />
    </ProductsMotion>
  )
}
