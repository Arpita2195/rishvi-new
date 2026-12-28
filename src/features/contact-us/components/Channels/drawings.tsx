import type { Channel } from '../../data/content'
import styles from './drawings.module.css'

/** Two chat bubbles: a question and the answer being typed. */
function Chat() {
  return (
    <svg className={styles.drawing} viewBox="0 0 148 104" focusable="false">
      <defs>
        <linearGradient id="chat-fill" x1="0" y1="0" x2="1" y2="1">
          <stop className={styles.from} />
          <stop className={styles.to} offset="1" />
        </linearGradient>
      </defs>
      <circle className={styles.disc} cx="74" cy="54" r="48" />
      <g data-build="pop" data-at="0" data-span="0.45">
        <path
          className={styles.paper}
          d="M24 12H86A12 12 0 0 1 98 24V44A12 12 0 0 1 86 56H40L26 67V56H24A12 12 0 0 1 12 44V24A12 12 0 0 1 24 12Z"
        />
      </g>
      <rect className={styles.line} x="26" y="26" width="56" height="5" rx="2.5" data-build="fill" data-at="0.3" data-span="0.35" />
      <rect className={styles.linePale} x="26" y="38" width="36" height="5" rx="2.5" data-build="fill" data-at="0.45" data-span="0.3" />
      <g data-build="pop" data-at="0.7" data-span="0.45">
        <path
          fill="url(#chat-fill)"
          className={styles.raised}
          d="M66 48H124A12 12 0 0 1 136 60V78A12 12 0 0 1 124 90H122V100L108 90H66A12 12 0 0 1 54 78V60A12 12 0 0 1 66 48Z"
        />
      </g>
      {[80, 95, 110].map((x, i) => (
        <circle key={x} className={styles.white} cx={x} cy="69" r="4" data-build="pop" data-at={1 + i * 0.14} data-span="0.25" />
      ))}
    </svg>
  )
}

/** An envelope that opens; the letter comes out. */
function Email() {
  return (
    <svg className={styles.drawing} viewBox="0 0 148 104" focusable="false">
      <defs>
        <linearGradient id="email-fill" x1="0" y1="0" x2="1" y2="1">
          <stop className={styles.from} />
          <stop className={styles.to} offset="1" />
        </linearGradient>
        <clipPath id="email-letter">
          <path d="M0 -20H148V94H0Z" />
        </clipPath>
      </defs>
      <circle className={styles.disc} cx="74" cy="54" r="48" />
      <path className={styles.flap} d="M31 50L69 18.500Q74 14.500 79 18.500L117 50Z" data-build="grow" data-at="0.1" data-span="0.4" />
      <rect className={styles.inside} x="30" y="48" width="88" height="48" rx="8" />
      <g clipPath="url(#email-letter)">
        <g data-build="move" data-y="44" data-at="0.4" data-span="0.7">
          <rect className={styles.paper} x="40" y="8" width="68" height="82" rx="6" />
          <circle className={styles.dot} cx="53" cy="22" r="5" />
          <rect className={styles.line} x="63" y="19.500" width="33" height="5" rx="2.5" />
          <rect className={styles.linePale} x="50" y="34" width="48" height="5" rx="2.5" />
          <rect className={styles.linePale} x="50" y="45" width="34" height="5" rx="2.5" />
        </g>
      </g>
      <path
        fill="url(#email-fill)"
        className={styles.raised}
        d="M30 53C30 49 34 48 37 50L70 70Q74 72.400 78 70L111 50C114 48 118 49 118 53V89A8 8 0 0 1 110 97H38A8 8 0 0 1 30 89Z"
      />
      <path className={styles.crease} d="M33 94L58 73M115 94L90 73" />
    </svg>
  )
}

/** A phone with a call coming in. */
function Phone() {
  return (
    <svg className={styles.drawing} viewBox="0 0 148 104" focusable="false">
      <defs>
        <linearGradient id="phone-fill" x1="0" y1="0" x2="1" y2="1">
          <stop className={styles.from} />
          <stop className={styles.to} offset="1" />
        </linearGradient>
      </defs>
      <circle className={styles.disc} cx="74" cy="54" r="48" />
      {[
        'M37 38Q27 52 37 66',
        'M25 29Q9 52 25 75',
        'M111 38Q121 52 111 66',
        'M123 29Q139 52 123 75',
      ].map((d, i) => (
        <path key={d} className={styles.wave} d={d} pathLength={1} data-build="draw" data-at={0.5 + (i % 2) * 0.2} data-span="0.35" />
      ))}
      <g data-motion="phone">
        <g data-build="pop" data-at="0" data-span="0.45">
          <rect className={styles.phone} x="49" y="6" width="50" height="92" rx="11" />
          <rect className={styles.screen} x="53" y="10" width="42" height="84" rx="7.5" />
          <rect className={styles.speaker} x="67" y="13.500" width="14" height="3" rx="1.5" />
        </g>
        <circle className={styles.caller} cx="74" cy="35" r="11" data-build="pop" data-at="0.3" data-span="0.3" />
        <path className={styles.callerInk} d="M74 28.500A4 4 0 1 1 73.990 28.500ZM66.500 42.200C68 37.800 80 37.800 81.500 42.200A11 11 0 0 1 66.500 42.200Z" data-build="pop" data-at="0.4" data-span="0.3" />
        <rect className={styles.line} x="61" y="52" width="26" height="4" rx="2" data-build="fill" data-at="0.45" data-span="0.3" />
        <g data-build="pop" data-at="0.55" data-span="0.35">
          <circle fill="url(#phone-fill)" cx="74" cy="76" r="11.500" />
          <path
            className={styles.white}
            transform="translate(67.300 69.300) scale(0.56)"
            d="M22 16.920v3a2 2 0 0 1-2.180 2 19.790 19.790 0 0 1-8.630-3.070 19.500 19.500 0 0 1-6-6 19.790 19.790 0 0 1-3.070-8.670A2 2 0 0 1 4.110 2h3a2 2 0 0 1 2 1.720 12.840 12.840 0 0 0 .7 2.810 2 2 0 0 1-.45 2.110L8.090 9.910a16 16 0 0 0 6 6l1.270-1.270a2 2 0 0 1 2.110-.45 12.840 12.840 0 0 0 2.810.7A2 2 0 0 1 22 16.920z"
          />
        </g>
      </g>
    </svg>
  )
}

export const drawings = { chat: Chat, email: Email, phone: Phone } satisfies Record<Channel['drawing'], () => React.JSX.Element>
