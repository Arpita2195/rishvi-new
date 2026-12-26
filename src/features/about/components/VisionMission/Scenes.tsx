import styles from './VisionMission.module.css'

const RAYS = [-75, -50, -25, 0, 25, 50, 75]

/** The upper and lower lid of an eye around 400,100. */
const eyelids = (halfWidth: number, bend: number) =>
  [-bend, bend].map(b => `M ${400 - halfWidth} 100 Q 400 ${100 + b * 2} ${400 + halfWidth} 100`)

/** A large eye, with a sun rising in its iris. */
export function VisionScene() {
  return (
    <svg
      className={styles.scene}
      viewBox="0 0 560 200"
      preserveAspectRatio="xMaxYMid slice"
      fill="none"
      aria-hidden="true"
      data-motion="visionScene"
    >
      <defs>
        <linearGradient id="vision-sun" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#287df4" />
          <stop offset="1" stopColor="#a34df4" />
        </linearGradient>
        <clipPath id="vision-horizon">
          <rect x="340" y="40" width="120" height="72" />
        </clipPath>
      </defs>
      <g stroke="#6b3fd6" strokeWidth="2" data-motion="eye">
        <path d="M 230 100 Q 400 -32 570 100 Q 400 232 230 100 Z" fill="#fff" fillOpacity="0.55" stroke="none" />
        {eyelids(170, 66).map(d => (
          <path key={d} d={d} pathLength="1" strokeOpacity="0.75" data-motion="lid" />
        ))}
        {[eyelids(212, 88), eyelids(254, 110), eyelids(296, 132)].map((pair, i) =>
          pair.map(d => (
            <path key={d} d={d} pathLength="1" strokeOpacity={0.36 - i * 0.1} data-motion="lid" />
          )),
        )}
      </g>
      <g data-motion="iris">
        <circle cx="400" cy="100" r="54" fill="#fff" stroke="#408ee3" strokeWidth="2.5" />
        <path d="M 356 112 H 444 M 372 124 H 428 M 386 136 H 414" stroke="#408ee3" strokeWidth="2.5" strokeLinecap="round" />
        <g clipPath="url(#vision-horizon)">
          <circle cx="400" cy="112" r="21" fill="url(#vision-sun)" data-motion="sun" />
        </g>
        {RAYS.map(angle => (
          <g key={angle} transform={`rotate(${angle} 400 112)`}>
            <path d="M 400 84 V 74" stroke="#6b3fd6" strokeWidth="2.5" strokeLinecap="round" data-motion="ray" />
          </g>
        ))}
      </g>
    </svg>
  )
}

/** An arrow in the middle of a target. */
export function MissionScene() {
  return (
    <svg
      className={styles.scene}
      viewBox="0 0 560 200"
      preserveAspectRatio="xMaxYMid slice"
      fill="none"
      aria-hidden="true"
      data-motion="missionScene"
    >
      <defs>
        <linearGradient id="mission-centre" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#287df4" />
          <stop offset="1" stopColor="#a34df4" />
        </linearGradient>
      </defs>
      {[116, 88, 62, 37].map((r, i) => (
        <circle
          key={r}
          cx="400"
          cy="100"
          r={r}
          fill="#fff"
          fillOpacity="0.32"
          stroke="#6b3fd6"
          strokeOpacity={0.16 + i * 0.14}
          strokeWidth="2"
          data-motion="targetRing"
        />
      ))}
      <circle cx="400" cy="100" r="15" fill="url(#mission-centre)" data-motion="targetRing" />
      {/* The arrow is drawn flat with its tip at 0,0, so it only has to move along its own line */}
      <g transform="translate(400 100) rotate(-15)">
        <path d="M -330 0 H -150" stroke="#6b3fd6" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 11" data-motion="trail" />
        <g data-motion="arrow">
          <path d="M -130 0 H -10" stroke="#20223d" strokeWidth="5" strokeLinecap="round" />
          <path d="M 0 0 L -20 -9 L -15 0 L -20 9 Z" fill="#20223d" />
          <path d="M -130 0 l -16 -13 h 20 l 14 13 l -14 13 h -20 Z" fill="#6b3fd6" />
        </g>
      </g>
    </svg>
  )
}
