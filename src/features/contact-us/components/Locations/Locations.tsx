import { Button } from '@/shared/components/ui/Button'
import { BuildOnScroll } from '@/shared/components/ui/BuildOnScroll'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { locations, offices } from '../../data/content'
import styles from './Locations.module.css'
import { MapBox } from './MapBox'
import { MapDrawing } from './MapDrawing'

export function Locations() {
  return (
    <RevealSection className={styles.section} aria-labelledby="locations-heading">
      <div className="wrap">
        <SectionIntro id="locations-heading" kicker={locations.kicker} heading={locations.heading} centered />
        <div className={styles.cards}>
          {offices.map(({ drawing, country, city, address, directions, place, search = place }) => (
            <article key={drawing} className={styles.card}>
              <MapBox place={place} search={search} city={city} directions={directions}>
                <BuildOnScroll className={styles.drawing}>
                  <MapDrawing town={drawing} />
                </BuildOnScroll>
              </MapBox>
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
