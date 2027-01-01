import styles from './ValuesStory.module.css'

const FILE = '/about-us/values-story'

/**
 * The film of the three values. The still of its last frame is always in the page;
 * ValuesStoryMotion adds the film on top of it when motion is allowed.
 */
export function ValuesStory() {
  return (
    <div className={styles.story} data-motion="story" aria-hidden="true">
      <picture>
        <source srcSet={`${FILE}.webp`} type="image/webp" />
        <img className={styles.still} src={`${FILE}.jpg`} alt="" width={1400} height={700} loading="lazy" decoding="async" />
      </picture>
      <video
        className={styles.film}
        data-motion="film"
        data-src={`${FILE}.mp4`}
        data-src-small={`${FILE}-small.mp4`}
        width={1400}
        height={700}
        muted
        playsInline
        preload="none"
        tabIndex={-1}
        disablePictureInPicture
      />
    </div>
  )
}
