import type { ReactElement } from 'react'
import styles from './MeetingScene.module.css'

/** `at` is when the panel's turn starts; every panel has one unit of time. */
type Panel = (props: { at: number }) => ReactElement

const TICK = 'M-5 0.500L-1.500 4L5.500 -3.500'

function Certificate({ at }: { at: number }) {
  return (
    <>
      <g data-build="pop" data-at={at} data-span="0.5">
        <rect className={styles.sheet} x="18" y="22" width="70" height="54" rx="6" />
        <path className={styles.strong} d="M30 37H62" />
        <path className={styles.soft} d="M30 49H76M30 60H56" />
      </g>
      <g data-build="pop" data-at={at + 0.4} data-span="0.4">
        <path className={styles.ribbon} d="M72 74L67 98L79 91L91 98L86 74Z" />
        <circle className={styles.violet} cx="79" cy="70" r="16" />
        <circle className={styles.ring} cx="79" cy="70" r="11.500" />
        <path className={styles.tick} transform="translate(79 70)" d={TICK} />
      </g>
    </>
  )
}

/** One piece of the puzzle is made to fit. */
function Modules({ at }: { at: number }) {
  return (
    <>
      <g data-build="pop" data-at={at} data-span="0.4">
        <path className={styles.blueTint} d="M25 24H55V36A7 7 0 1 1 55 49V54H49A7 7 0 1 0 36 54H25A5 5 0 0 1 20 49V29A5 5 0 0 1 25 24Z" />
        <path className={styles.violetTint} d="M20 57H36A7 7 0 1 1 49 57H55V69A7 7 0 1 1 55 82V91H25A5 5 0 0 1 20 86Z" />
        <path className={styles.blue} d="M58 91V82A7 7 0 1 0 58 69V57H70A7 7 0 1 1 83 57H92V86A5 5 0 0 1 87 91Z" />
      </g>
      <g data-build="move" data-x="14" data-y="-14" data-at={at + 0.3} data-span="0.6">
        <path
          className={styles.violet}
          data-build="pop"
          data-at={at + 0.3}
          data-span="0.3"
          d="M58 24H87A5 5 0 0 1 92 29V54H83A7 7 0 1 0 70 54H58V49A7 7 0 1 0 58 36Z"
        />
      </g>
    </>
  )
}

function Chat({ at }: { at: number }) {
  return (
    <>
      <g data-build="pop" data-at={at} data-span="0.4">
        <path className={styles.blue} d="M26 20H70A9 9 0 0 1 79 29V46A9 9 0 0 1 70 55H38L25 65V55A9 9 0 0 1 17 46V29A9 9 0 0 1 26 20Z" />
        <path className={styles.light} d="M29 32H66M29 43H54" />
      </g>
      <g data-build="pop" data-at={at + 0.45} data-span="0.4">
        <path className={styles.bubble} d="M48 52H88A9 9 0 0 1 97 61V76A9 9 0 0 1 89 85V95L76 85H48A9 9 0 0 1 39 76V61A9 9 0 0 1 48 52Z" />
        {[56, 68, 80].map(x => (
          <circle key={x} className={styles.white} cx={x} cy="68.500" r="3.600" />
        ))}
      </g>
    </>
  )
}

function Globe({ at }: { at: number }) {
  return (
    <>
      <g data-build="pop" data-at={at} data-span="0.5">
        <circle className={styles.globe} cx="54" cy="62" r="34" />
        <path className={styles.meridian} d="M54 28V96M20 62H88M25.500 44H82.500M25.500 80H82.500M54 28C34 46 34 78 54 96C74 78 74 46 54 28Z" />
      </g>
      <g data-build="move" data-y="-16" data-at={at + 0.45} data-span="0.4">
        <g data-build="pop" data-at={at + 0.45} data-span="0.25">
          <path className={styles.pin} d="M79 59C67 45 62 38 62 31A17 17 0 0 1 96 31C96 38 91 45 79 59Z" />
          <circle className={styles.white} cx="79" cy="31" r="6.500" />
        </g>
      </g>
    </>
  )
}

function Growth({ at }: { at: number }) {
  return (
    <>
      <path className={styles.axis} d="M18 94H96" data-build="fill" data-at={at} data-span="0.3" />
      {[18, 28, 40, 54].map((height, i) => (
        <rect
          key={height}
          className={i === 3 ? styles.violet : i === 2 ? styles.blue : styles.blueTint}
          x={22 + i * 18}
          y={94 - height}
          width="13"
          height={height}
          rx="3"
          data-build="grow"
          data-at={at + i * 0.12}
          data-span="0.35"
        />
      ))}
      <path className={styles.trend} d="M22 62L44 48L60 52L88 24" pathLength={1} data-build="draw" data-at={at + 0.4} data-span="0.4" />
      <path className={styles.arrow} d="M76 21L91 21L91 36" data-build="pop" data-at={at + 0.75} data-span="0.15" />
    </>
  )
}

function Method({ at }: { at: number }) {
  return (
    <>
      <path className={styles.link} d="M30 30V82" pathLength={1} data-build="draw" data-at={at} data-span="0.7" />
      {[30, 56, 82].map((y, i) => (
        <g key={y}>
          <path
            className={i === 0 ? styles.strong : styles.soft}
            d={`M52 ${y}H${[94, 86, 90][i]}`}
            data-build="pop"
            data-at={at + i * 0.3}
            data-span="0.25"
          />
          <g data-build="pop" data-at={at + i * 0.3} data-span="0.25">
            <circle className={i === 1 ? styles.blueDark : styles.violet} cx="30" cy={y} r="11" />
            <path className={styles.tick} transform={`translate(30 ${y})`} d={TICK} />
          </g>
        </g>
      ))}
    </>
  )
}

/** In the order of the points next to the drawing. */
export const pictures: readonly Panel[] = [Certificate, Modules, Chat, Globe, Growth, Method]
