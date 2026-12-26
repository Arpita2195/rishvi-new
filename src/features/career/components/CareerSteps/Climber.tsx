import { standing } from './walk'
import styles from './Climber.module.css'

const SHOE = 'M-4.6 -3.6 L2.2 -3.6 C4.2 -1 8.2 -0.6 10.2 1.4 C11.2 2.6 11 4.6 9.6 4.6 L-4.4 4.6 C-5.6 4.6 -6 -1 -4.6 -3.6Z'

function Shoe({ transform, part }: { transform: string; part: string }) {
  return (
    <g transform={transform} data-part={part}>
      <path d={SHOE} className={styles.shoe} />
      <path d="M-5 3.2 H10.6 V3.6 C10.6 5 10 5.4 9.4 5.4 H-4.2 C-5.2 5.4 -5.2 4 -5 3.2Z" className={styles.sole} />
    </g>
  )
}

/** The person on the stairs. Drawn standing; CareerStepsMotion moves the parts (data-part). */
export function Climber({ className }: { className?: string }) {
  return (
    <svg className={className} data-motion="climber" viewBox="-40 -112 80 120" aria-hidden="true" focusable="false">
      <ellipse cx="1" cy="0" rx="19" ry="4.5" className={styles.contact} />
      <g data-part="facing">
        <path d={standing.farArm} data-part="farArm" className={styles.sleeveFar} />
        <circle r="3.6" transform={standing.farHand} data-part="farHand" className={styles.skinFar} />
        <path d={standing.farLeg} data-part="farLeg" className={styles.legFar} />
        <Shoe transform={standing.farShoe} part="farShoe" />
        <path d={standing.nearLeg} data-part="nearLeg" className={styles.leg} />
        <Shoe transform={standing.nearShoe} part="nearShoe" />
        <g transform={standing.body} data-part="body">
          {/* Backpack */}
          <path className={styles.bag} d="M-8 -80 C-17 -81 -20 -76 -20 -68 L-20 -57 C-20 -52 -17 -50 -13 -50 L-7 -50Z" />
          <path className={styles.bagShade} d="M-20 -64 L-20 -57 C-20 -52 -17 -50 -13 -50 L-11 -50 L-11 -64Z" />
          {/* Neck */}
          <path className={styles.skinShade} d="M-3.6 -90 L4 -90 L4 -80 C2 -77 -2 -77 -4 -80Z" />
          {/* Shirt */}
          <path
            className={styles.shirt}
            d="M-4.5 -83.5 C-9.5 -82 -10.5 -77 -10 -70 L-8.6 -46 C-5 -43.6 5 -43.6 8.4 -46 C9.4 -55 10.4 -64 8.8 -73 C8 -79 6.4 -82.4 4 -83.5 C1.4 -81 -2 -81 -4.5 -83.5Z"
          />
          <path className={styles.shirtShade} d="M-10 -70 L-8.6 -46 C-7 -45 -5 -44.5 -3 -44.3 C-5.6 -54 -6.6 -68 -5.6 -79Z" />
          <path className={styles.strap} d="M-3 -83 C2 -78 3.4 -70 0 -62 C-2 -58 -6 -55.6 -9 -55" />
          {/* Head, looking to the right */}
          <path
            className={styles.skin}
            d="M-6.4 -99 C-6.4 -106 -1.6 -108.6 2.6 -108.2 C7.4 -107.8 9.2 -104 9 -100.6 L10.9 -97 C11.2 -96.2 10.6 -95.8 9.5 -95.8 C9.6 -92.4 8.6 -89.6 5.4 -89.2 C1.6 -88.6 -3.4 -89.4 -5 -92.4Z"
          />
          <path
            className={styles.hair}
            d="M-7.6 -95 C-10.4 -103 -7.4 -111 1.4 -111.6 C7.8 -112 11.4 -108.6 9.8 -104 C7.6 -105.6 3.6 -105.2 1.4 -105.2 C1.6 -102.4 0.4 -100.6 -0.8 -100 C-1.6 -101.6 -3.8 -101 -3.6 -98.8 C-3.4 -97 -2 -96.4 -1.6 -96.6 C-1.8 -93.6 -3.6 -91.4 -5.4 -90.8 C-6.6 -92 -7.2 -93.6 -7.6 -95Z"
          />
          <circle cx="6.2" cy="-99.6" r="0.95" className={styles.eye} />
          <path d="M4.4 -102.4 C5.6 -103.2 7 -103.1 8 -102.5" className={styles.brow} />
          <path d="M5.4 -93 C6.6 -92.2 7.8 -92.4 8.6 -93.2" className={styles.smile} />
        </g>
        <path d={standing.nearArm} data-part="nearArm" className={styles.sleeve} />
        <circle r="3.8" transform={standing.nearHand} data-part="nearHand" className={styles.skin} />
      </g>
    </svg>
  )
}
