import { cx } from '@/shared/lib/cx'
import type { ProductPicture as Picture, ProductScreen } from '../../home.types'
import styles from './Products.module.css'

function Screen({ title, question, rows, choice }: ProductScreen) {
  return (
    <div className={styles.screen}>
      <div className={styles.screenHead}>
        <strong>{title}</strong>
        <span>Example</span>
      </div>
      {question && <div className={styles.question}>{question}</div>}
      <dl className={styles.rows}>
        {rows.map(({ label, value, off }) => (
          <div key={label} className={cx(off && styles.off)}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {choice && (
        <div className={styles.choice}>
          {choice.map(word => (
            <span key={word}>{word}</span>
          ))}
        </div>
      )}
    </div>
  )
}

/** `eager` loads the picture before its product is opened. */
export function ProductPicture({ picture, eager }: { picture: Picture; eager: boolean }) {
  const loading = eager ? 'eager' : 'lazy'
  return (
    <div className={cx(styles.picture, styles[picture.kind])}>
      <img {...picture.image} loading={loading} className={styles.image} />
      {picture.kind === 'window' && picture.dialog && <img {...picture.dialog} loading={loading} className={styles.dialog} />}
      {picture.kind === 'example' && <Screen {...picture.screen} />}
    </div>
  )
}
