import { Head, people } from '@/shared/components/ui/People'
import styles from './MeetingScene.module.css'
import { shoulder } from './screen'

const { sam, maya, noah } = people
const SIZE = 0.84

/** Stands next to the screen and points at it. The arm is a group of its own, so it can move. */
export function Consultant({ angle }: { angle: number }) {
  return (
    <>
      <g transform={`translate(80 151) scale(${SIZE})`}>
        {/* Trousers and shoes */}
        <path className={styles.trousers} d="M-37 186L-35 404H-11L1 250L9 404H33L38 186Z" />
        <path className={styles.trouserFold} d="M1 250L0 206" />
        <path className={styles.shoe} d="M-37 402H-10C-7 409 3 411 6 417C7 421 5 423 2 423H-37ZM7 402H34C37 409 47 411 50 417C51 421 49 423 46 423H7Z" />
        {/* Jacket */}
        <path d="M-13 45C-34 50 -47 58 -47 84C-47 108 -40 128 -41 148C-42 170 -45 190 -46 205C-20 214 26 214 46 205C44 188 39 168 39 148C39 126 43 104 43 84C42 60 34 50 14 45Z" fill={sam.coat} />
        <path className={styles.shirt} d="M-13 45L4 88L15 45L11 40H-11Z" />
        <path d="M-13 45L-22 55L-8 90L5 118L4 86ZM15 45L25 54L17 90L5 118L4 86Z" fill={sam.fold} />
        <path className={styles.fold} d="M5 118C6 150 5 180 4 210" stroke={sam.fold} />
        <circle cx="0" cy="136" r="2.200" fill={sam.fold} />
        <Head look={sam} turn={1} />
        {/* The other arm holds a tablet */}
        <path className={styles.tablet} d="M-36 118L15 107L26 158L-25 170Z" />
        <path className={styles.sleeve} d="M-37 76C-50 100 -53 124 -46 146L-20 157" stroke={sam.coat} />
        <path className={styles.fold} d="M-34 96C-39 112 -41 124 -38 135" stroke={sam.fold} />
        <path className={styles.cuff} d="M-19 148L-23 166" />
        <path d="M-17 150C-9 149 -1 151 3 155C5 158 3 161 0 161C2 164 0 167 -4 167C-10 168 -16 168 -21 165Z" fill={sam.face} />
      </g>
      <g transform={`translate(${shoulder.x} ${shoulder.y}) scale(${SIZE})`}>
        <g transform={`rotate(${angle})`} data-motion="arm">
          <path className={styles.sleeve} d="M4 1C22 7 42 6 60 1" stroke={sam.coat} />
          <path className={styles.fold} d="M2 9C16 14 28 15 38 14" stroke={sam.fold} />
          <path className={styles.cuff} d="M68 -9L70 9" />
          <path d="M71 -7C79 -9 85 -7 87 -4L101 -4.500C105 -4.500 105 0.500 101 1L90 2C91 6 87 10 81 10C77 10 73 9 71 8Z" fill={sam.face} />
          <path className={styles.finger} d="M80 2.500L89 2M80 6L87 5.500" stroke={sam.shade} />
        </g>
      </g>
    </>
  )
}

/** Back of the coat; the chair covers the rest. */
function Back({ coat, fold }: { coat: string; fold: string }) {
  return (
    <>
      <path d="M-40 156C-58 148 -64 124 -62 100C-60 68 -42 55 -14 47H14C42 55 60 68 62 100C64 124 58 148 40 156Z" fill={coat} />
      <path className={styles.fold} d="M-44 146C-46 126 -44 108 -39 94M44 146C46 126 44 108 39 94" stroke={fold} />
    </>
  )
}

function Chair() {
  return (
    <>
      <path className={styles.chairLeg} d="M0 178V196M-26 204C-20 196 -8 194 0 194C8 194 20 196 26 204" />
      <rect className={styles.chairSeat} x="-54" y="168" width="108" height="15" rx="7.500" />
      <rect className={styles.chair} x="-48" y="100" width="96" height="74" rx="20" />
      <path className={styles.chairLine} d="M-30 117C-12 112 12 112 30 117" />
    </>
  )
}

/** Sits with her back to us and looks at the screen. */
export function Client() {
  return (
    <g transform="translate(300 346) scale(0.8)">
      <path className={styles.sleeve} d="M46 82C62 92 72 92 88 84" stroke={maya.fold} />
      <path d="M92 74C100 70 108 71 112 75C113 79 108 84 100 86L95 91Z" fill={maya.face} />
      <Back coat={maya.coat} fold={maya.fold} />
      <g transform="rotate(-5)">
        <path d="M-10 18H10V50C6 55 -6 55 -10 50Z" fill={maya.shade} />
        <circle cx="-22.500" cy="4" r="4.600" fill={maya.shade} />
        <circle cx="22.500" cy="4" r="4.600" fill={maya.shade} />
        <circle cx="1" cy="-40" r="12.500" fill={maya.hairColour} />
        <path d="M-23 4C-28 -25 -15 -37 0 -37C15 -37 28 -25 23 4C21 19 11 27 0 27C-11 27 -21 19 -23 4Z" fill={maya.hairColour} />
        <path className={styles.hairLine} d="M-15 12C-15 -8 -9 -22 -2 -29M15 12C15 -8 9 -22 3 -29M0 18V-26" />
      </g>
      <path d="M-15 47C-8 53 8 53 15 47L18 54C8 61 -8 61 -18 54Z" fill={maya.fold} />
      <Chair />
    </g>
  )
}

/** Sits next to her and turns his head to the others. */
export function Colleague() {
  return (
    <g transform="translate(486 338) scale(0.82)">
      <path className={styles.sleeve} d="M46 86C58 100 68 104 80 100" stroke={noah.fold} />
      <path className={styles.pen} d="M108 74L98 101" />
      <path d="M84 91C91 86 99 85 104 88C108 90 107 95 103 96L98 103C94 107 89 108 86 108Z" fill={noah.face} />
      <Back coat={noah.coat} fold={noah.fold} />
      <path d="M-8 18H14V48C8 55 -4 55 -9 48Z" fill={noah.shade} />
      <path
        d="M-16 -20C-20 -14 -20 -8 -19.500 -4L-25 5C-25.500 7 -23.500 8 -21 8L-21.500 13C-21 15 -20 16 -20.500 18C-21.500 26 -18 31 -10 31C0 32 9 26 13 16L15 -10L4 -26Z"
        fill={noah.face}
      />
      <circle cx="9" cy="4" r="4.800" fill={noah.shade} />
      <path
        d="M-17 -15C-22 -21 -20 -29 -13 -30C-10 -37 -1 -39 5 -35C13 -37 21 -31 21 -24C27 -18 27 -8 23 -3C24 8 20 15 13 17L14 2C12 -3 6 -3 4 2L1 -9C-4 -7 -8 -10 -9 -14C-12 -12 -15 -12 -17 -15Z"
        fill={noah.hairColour}
      />
      <path className={styles.brow} d="M-18.500 -6C-16.500 -8 -12 -8 -10 -6" stroke={noah.hairColour} />
      <circle className={styles.eye} cx="-14" cy="0.500" r="2" />
      <path className={styles.smile} d="M-19.500 18C-16.500 20.500 -13 20 -10.500 17" />
      <path d="M-13 47C-6 53 8 53 16 47L19 54C8 61 -8 61 -17 54Z" fill={noah.fold} />
      <Chair />
    </g>
  )
}
