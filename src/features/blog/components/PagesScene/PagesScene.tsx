import { BuildOnLoad } from '@/shared/components/ui/BuildOnScroll'
import styles from './PagesScene.module.css'

/** Three article cards that build themselves beside the title. */
export function PagesScene() {
  return (
    <BuildOnLoad className={styles.scene}>
      <svg viewBox="0 0 460 260">
        <g data-build="move" data-x="-60" data-at="0.15" data-span="0.4">
          <g transform="rotate(-7 110 140)">
            <Card x={40} accent="var(--blue)" tint="var(--blue-tint)" />
          </g>
        </g>
        <g data-build="move" data-x="60" data-at="0.15" data-span="0.4">
          <g transform="rotate(7 350 140)">
            <Card x={280} accent="var(--magenta)" tint="var(--violet-tint)" />
          </g>
        </g>
        <g data-build="pop" data-at="0" data-span="0.35">
          <rect className={styles.panel} x="140" y="20" width="180" height="224" rx="16" />
          <rect x="156" y="36" width="148" height="86" rx="10" fill="var(--violet-soft)" />
        </g>
        <path data-build="grow" data-at="0.4" d="M168 122l42-48 28 30 20-20 34 38z" fill="var(--violet-mid)" />
        <circle data-build="pop" data-at="0.5" cx="182" cy="60" r="11" fill="var(--blue)" />
        <rect data-build="fill" data-at="0.55" x="156" y="138" width="132" height="13" rx="6.5" fill="var(--navy)" />
        {[164, 180, 196].map((y, i) => (
          <rect key={y} data-build="fill" data-at={0.65 + i * 0.07} x="156" y={y} width={148 - i * 24} height="8" rx="4" fill="var(--violet-tint)" />
        ))}
        <rect data-build="pop" data-at="0.85" x="156" y="214" width="72" height="18" rx="7" fill="var(--violet)" />
      </svg>
    </BuildOnLoad>
  )
}

function Card({ x, accent, tint }: { x: number; accent: string; tint: string }) {
  return (
    <>
      <rect className={styles.panel} x={x} y="52" width="140" height="176" rx="14" />
      <rect x={x + 14} y="66" width="112" height="62" rx="9" fill={tint} />
      <rect x={x + 14} y="142" width="92" height="10" rx="5" fill={accent} />
      <rect x={x + 14} y="164" width="112" height="7" rx="3.5" fill="var(--line)" />
      <rect x={x + 14} y="180" width="80" height="7" rx="3.5" fill="var(--line)" />
    </>
  )
}
