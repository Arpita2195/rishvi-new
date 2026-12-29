import styles from './HeroScreens.module.css'

/**
 * Back left, back right, front. Each has its own small copies in public/portfolio/hero/ (the top
 * of the desktop screenshot): the browser blurs the text when it shrinks the large one this much.
 */
const sites = ['nkb-stays', 'uk-e-invoicing', 'numero-insights']

/** Three of the sites, fanned out beside the title. */
export function HeroScreens() {
  return (
    <div className={styles.scene} aria-hidden="true">
      {sites.map(slug => (
        <span key={slug} className={styles.card}>
          <img
            src={`/portfolio/hero/${slug}-640.webp`}
            srcSet={`/portfolio/hero/${slug}-360.webp 360w, /portfolio/hero/${slug}-640.webp 640w`}
            sizes="(max-width: 700px) 175px, 275px"
            alt=""
            width={640}
            height={440}
          />
        </span>
      ))}
    </div>
  )
}
