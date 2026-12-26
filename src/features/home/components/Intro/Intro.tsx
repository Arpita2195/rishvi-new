import { cx } from '@/shared/lib/cx'
import styles from './Intro.module.css'
import { IntroMotion } from './IntroMotion'

const BIG_WORD = 'RISHVI'.split('')
const LOGO = '/logo-white.svg'

export function Intro() {
  return (
    <IntroMotion className={styles.section} aria-label="Rishvi Hyper Commerce brand introduction">
      <div className={styles.curtain} data-motion="curtain">
        <div className={styles.bg} aria-hidden="true" data-motion="lights">
          <div className={cx(styles.ambient, styles.ambientBlue)} data-motion="ambientBlue" />
          <div className={cx(styles.ambient, styles.ambientViolet)} data-motion="ambientViolet" />
          <div className={styles.halo} data-motion="halo" />
        </div>

        {/* Dynamic oversized RISHVI typography */}
        <div className={styles.bigtypeLayer} aria-hidden="true" data-motion="bigTypeLayer">
          <div className={styles.bigtypeTrack} data-motion="bigTypeTrack">
            <div className={styles.bigtypeRow}>
              {BIG_WORD.map((ch, idx) => (
                <span className={styles.bigtypeMask} key={`${ch}-${idx}`}>
                  <span className={styles.bigtypeLetter} data-motion="bigLetter">
                    {ch}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Original colored RISHVI Hyper Commerce logo unveiled progressively */}
        <div className={styles.center} data-motion="logoStage">
          <div className={styles.logoLockup} data-motion="logoGroup">
            <div className={styles.iconWrap} data-motion="iconWrap">
              {[0, 1, 2, 3].map(idx => (
                <img
                  key={idx}
                  src={LOGO}
                  alt=""
                  className={cx(styles.logoImg, styles.iconQ, styles[`iconQ${idx + 1}`])}
                  data-motion="iconQ"
                  draggable="false"
                />
              ))}
            </div>

            {[0, 1, 2, 3, 4, 5].map(idx => (
              <img
                key={idx}
                src={LOGO}
                alt={idx === 0 ? 'RISHVI' : ''}
                className={cx(styles.logoImg, styles.wordLetter, styles[`wordLetter${idx + 1}`])}
                data-motion="letterSlice"
                draggable="false"
              />
            ))}

            <img
              src={LOGO}
              alt="HYPER COMMERCE"
              className={cx(styles.logoImg, styles.sliceTagline)}
              data-motion="tagline"
              draggable="false"
            />
          </div>
        </div>
      </div>
    </IntroMotion>
  )
}
