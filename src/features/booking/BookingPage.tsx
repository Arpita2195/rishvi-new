import { Banner } from '@/shared/components/sections/Banner'
import { BuildOnLoad } from '@/shared/components/ui/BuildOnScroll'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import styles from './BookingPage.module.css'
import { BookingScene } from './BookingScene'
import { BookingCalendar } from './components/BookingCalendar'
import { booking, calendarText, calendarUrl } from './data'

export function BookingPage() {
  return (
    <>
      <Banner title={booking.title} />
      <RevealSection className={styles.section} aria-labelledby="booking-heading">
        <div className="wrap">
          <div className={styles.intro}>
            <div>
              <SectionIntro id="booking-heading" kicker={booking.kicker} heading={booking.heading} />
              <p className={cx('prose', styles.text)}>{booking.text}</p>
              <p className={styles.hint}>
                {calendarText.hint}{' '}
                <a href={calendarUrl} {...externalLinkProps(calendarUrl)}>
                  {calendarText.link}
                </a>
              </p>
            </div>
            <BuildOnLoad className={styles.drawing}>
              <BookingScene />
            </BuildOnLoad>
          </div>
          <BookingCalendar />
        </div>
      </RevealSection>
    </>
  )
}
