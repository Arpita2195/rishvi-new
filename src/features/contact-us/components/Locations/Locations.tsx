import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { locations, offices } from '../../data/content'
import styles from './Locations.module.css'

/** The Google map with the live page's settings. */
const mapUrl = (place: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(place)}&t=m&z=8&output=embed&iwloc=near`

export function Locations() {
  return (
    <RevealSection className={styles.section} aria-labelledby="locations-heading">
      <div className="wrap">
        <SectionIntro id="locations-heading" kicker={locations.kicker} heading={locations.heading} centered />
        <div className={styles.cards}>
          {offices.map(({ country, city, address, directions, place }) => (
            <article key={city} className={styles.card}>
              <iframe className={styles.map} src={mapUrl(place)} title={place} loading="lazy" allowFullScreen />
              <div className={styles.copy}>
                <div>
                  <p className={styles.country}>{country}</p>
                  <h3 className={styles.city}>{city}</h3>
                  <p className={styles.address}>{address}</p>
                </div>
                <Button href={directions} {...externalLinkProps(directions)} className={styles.button}>
                  {locations.button}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  )
}
