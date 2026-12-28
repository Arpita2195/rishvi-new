import styles from './MeetingScene.module.css'
import { pictures } from './panels'
import { armAngles, PANEL, panels } from './screen'
import { Client, Colleague, Consultant } from './team'

/** A project meeting: a consultant explains the six points on the wall screen. */
export function MeetingScene() {
  return (
    <svg className={styles.scene} viewBox="0 0 600 530" focusable="false">
      <path className={styles.backdrop} d="M118 96C196 6 420 -14 520 66C612 140 620 330 560 420C500 506 190 520 92 440C10 370 40 186 118 96Z" />
      <ellipse className={styles.floor} cx="306" cy="510" rx="276" ry="12" />

      {/* Plant */}
      <g transform="translate(16 98) scale(0.8)">
        <path className={styles.stem} d="M32 452C32 420 30 404 24 386M32 448C36 424 44 412 52 404M31 450C26 434 18 426 10 422" />
        <path className={styles.leaf} d="M24 388C6 376 4 350 18 334C34 348 38 372 24 388Z" />
        <path className={styles.leafDark} d="M50 406C48 386 60 372 78 368C80 388 68 404 50 406Z" />
        <path className={styles.leafDark} d="M11 424C-4 424 -14 414 -16 400C-2 398 10 408 11 424Z" />
        <path className={styles.pot} d="M10 452H54L49 504H15Z" />
      </g>

      {/* The screen on the wall */}
      <rect className={styles.frame} x="186" y="12" width="402" height="274" rx="18" />
      <rect className={styles.display} x="194" y="20" width="386" height="258" rx="11" />
      {panels.map(({ x, y }, i) => {
        const Picture = pictures[i]!
        return (
          <g key={i} transform={`translate(${x} ${y})`} className={styles.panel} data-motion="panel" data-point={i}>
            <rect className={styles.card} width={PANEL.width} height={PANEL.height} rx="12" />
            <Picture at={i} />
          </g>
        )
      })}

      <Consultant angle={armAngles.at(-1)!} />

      {/* Desk, seen from behind the people who sit at it */}
      <path className={styles.deskLeg} d="M232 446V506M572 446V506" />
      <path className={styles.deskTop} d="M240 402H564L592 440H212Z" />
      <path className={styles.deskEdge} d="M212 440H592V446A6 6 0 0 1 586 452H218A6 6 0 0 1 212 446Z" />
      {/* Notes, laptop and mug */}
      <path className={styles.paper} d="M530 414H564L574 433H534Z" />
      <path className={styles.paperLine} d="M538 420H553M540 427H550" />
      <path className={styles.laptopFoot} d="M366 412H432L440 424H360Z" />
      <rect className={styles.laptop} x="366" y="362" width="66" height="50" rx="6" />
      <rect className={styles.laptopScreen} x="371" y="367" width="56" height="39" rx="3" />
      <path className={styles.laptopChart} d="M378 397L389 387L399 391L419 375" />
      <path className={styles.mugHandle} d="M237 402H233A6 6 0 0 0 233 414H237" />
      <path className={styles.mug} d="M236 396H257V415A6 6 0 0 1 251 421H242A6 6 0 0 1 236 415Z" />

      <Client />
      <Colleague />
    </svg>
  )
}
