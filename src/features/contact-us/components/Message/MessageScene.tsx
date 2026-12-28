import { people, Person } from '@/shared/components/ui/People'
import { flightPath, landed } from './flight'
import styles from './MessageScene.module.css'

/** Someone writes a message at a laptop; it flies as a paper plane to a colleague with a headset. */
export function MessageScene() {
  return (
    <svg className={styles.scene} viewBox="0 0 620 400" focusable="false">
      <defs>
        <linearGradient id="message-grad" x1="0" y1="0" x2="1" y2="1">
          <stop className={styles.from} />
          <stop className={styles.to} offset="1" />
        </linearGradient>
        <mask id="message-trail" maskUnits="userSpaceOnUse" x="0" y="0" width="620" height="400">
          <path className={styles.trailMask} d={flightPath} pathLength={1} strokeDashoffset="0" data-motion="trail" />
        </mask>
      </defs>
      <circle className={styles.disc} cx="168" cy="234" r="146" />
      <circle className={styles.discBlue} cx="474" cy="250" r="130" />
      <ellipse className={styles.floor} cx="168" cy="390" rx="150" ry="7" />
      <ellipse className={styles.floor} cx="474" cy="390" rx="132" ry="7" />

      {/* The message */}
      <g data-build="pop" data-at="0" data-span="0.16">
        <path className={styles.card} d="M52 36H164A14 14 0 0 1 178 50V118A14 14 0 0 1 164 132H92L74 148V132H52A14 14 0 0 1 38 118V50A14 14 0 0 1 52 36Z" />
      </g>
      <circle className={styles.pale} cx="60" cy="59" r="7" data-build="pop" data-at="0.08" data-span="0.08" />
      {[
        { x: 74, y: 55.5, width: 58, tone: styles.violet },
        { x: 53, y: 77, width: 108, tone: styles.pale },
        { x: 53, y: 93, width: 94, tone: styles.pale },
        { x: 53, y: 109, width: 62, tone: styles.pale },
      ].map(({ y, tone, ...line }, i) => (
        <rect key={y} className={tone} {...line} y={y} height="7" rx="3.5" data-build="fill" data-at={0.1 + i * 0.06} data-span="0.08" />
      ))}

      {/* The writer */}
      <g transform="translate(168 212) scale(1.08)">
        <Person look={{ ...people.noah, lightSmile: true }} />
      </g>
      <path className={styles.leg} d="M62 340L54 388M276 340L284 388" />
      <rect className={styles.desk} x="22" y="328" width="294" height="14" rx="7" />
      <rect className={styles.laptop} x="110" y="264" width="116" height="65" rx="9" />
      <circle className={styles.logo} cx="168" cy="296" r="7" />
      <rect className={styles.laptopFoot} x="98" y="324" width="140" height="6" rx="3" />
      <path className={styles.handle} d="M66 303H60A8 8 0 0 0 60 319H66" />
      <path className={styles.mug} d="M65 296H94V320A8 8 0 0 1 86 328H73A8 8 0 0 1 65 320Z" />
      <path className={styles.stem} d="M274 304C274 292 273 284 270 276M275 304C277 294 282 288 288 284" />
      <path className={styles.leaf} d="M270 278C258 270 257 254 266 244C277 253 280 268 270 278Z" />
      <path className={styles.leafDark} d="M286 286C286 272 296 263 308 262C308 276 299 286 286 286Z" />
      <path className={styles.pot} d="M259 302H291L287 328H263Z" />

      {/* The colleague */}
      <g transform="translate(474 212) scale(1.08)">
        <Person look={people.lena} />
        <path className={styles.headband} d="M-28 0C-32 -50 32 -50 28 0" />
        <rect className={styles.earcup} x="-34" y="-9" width="12" height="22" rx="6" />
        <rect className={styles.earcup} x="22" y="-9" width="12" height="22" rx="6" />
        <path className={styles.boom} d="M-28 12C-27 23 -20 26 -12 24" />
        <rect className={styles.mic} x="-15" y="20.500" width="10" height="6.500" rx="3.250" />
      </g>
      <path className={styles.leg} d="M378 340L370 388M570 340L578 388" />
      <rect className={styles.desk} x="344" y="328" width="260" height="14" rx="7" />
      <rect className={styles.laptop} x="418" y="268" width="112" height="61" rx="9" />
      <circle className={styles.logo} cx="474" cy="298" r="7" />
      <rect className={styles.laptopFoot} x="407" y="324" width="134" height="6" rx="3" />

      {/* The answer */}
      <g data-build="pop" data-at="0.84" data-span="0.16">
        <path
          className={styles.answer}
          fill="url(#message-grad)"
          d="M452 26H552A14 14 0 0 1 566 40V94A14 14 0 0 1 552 108H516L496 126V108H452A14 14 0 0 1 438 94V40A14 14 0 0 1 452 26Z"
        />
        <circle className={styles.white} cx="471" cy="67" r="17" />
        <path className={styles.tick} d="M463.500 67.500L469 73L479 61.500" />
        <rect className={styles.white} x="499" y="55" width="50" height="7" rx="3.5" />
        <rect className={styles.whiteSoft} x="499" y="71" width="34" height="7" rx="3.5" />
      </g>

      <path className={styles.trail} d={flightPath} mask="url(#message-trail)" data-motion="path" />
      <g transform={landed} data-motion="plane">
        <path className={styles.wing} d="M20 0L-18 -15L-9 -1Z" />
        <path className={styles.fold} d="M20 0L-9 -1L-8 12L-1.500 4.500Z" />
        <path className={styles.wingNear} d="M20 0L-9 -1L-17 9L-2.500 4.800L5 12Z" />
      </g>
    </svg>
  )
}
