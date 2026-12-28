import styles from './Person.module.css'

type Hair = 'short' | 'curly' | 'bob' | 'bun'

interface Look {
  hair: Hair
  hairColour: string
  face: string
  /** Neck and ears, a little darker than the face. */
  shade: string
  coat: string
  /** Folds and lapels of the coat. */
  fold: string
  beard?: boolean
  glasses?: boolean
  /** Beards always have it. */
  lightSmile?: boolean
}

export const people = {
  maya: { hair: 'bun', hairColour: '#33262b', face: '#e3ab84', shade: '#cb8f69', coat: '#6b3fd6', fold: '#5630b4' },
  sam: { hair: 'short', hairColour: '#2f2a35', face: '#c78c65', shade: '#ad744f', coat: '#408ee3', fold: '#2f6fc4', beard: true, glasses: true },
  lena: { hair: 'bob', hairColour: '#7a4a2c', face: '#f0bf9c', shade: '#dba27d', coat: '#2f6fc4', fold: '#245a9f' },
  noah: { hair: 'curly', hairColour: '#3a2a2e', face: '#8f5b3e', shade: '#784a31', coat: '#7b61d9', fold: '#6249bd' },
} as const satisfies Record<string, Look>

const backHair: Partial<Record<Hair, string>> = {
  bob: 'M-28 -8C-34 -58 34 -58 28 -8C32 14 31 30 25 38L14 26H-14L-25 38C-31 30 -32 14 -28 -8Z',
}

const frontHair: Record<Hair, string> = {
  short: 'M-23 0C-28 -24 -18 -39 4 -39C22 -39 28 -22 23 0C22 -7 20 -13 17 -17C6 -13 -8 -13 -16 -18C-20 -13 -22 -7 -23 0Z',
  curly: 'M-23 -3C-26 -10 -25 -17 -21 -21C-22 -28 -16 -34 -10 -33C-6 -39 4 -40 8 -35C15 -36 21 -30 20 -24C25 -19 26 -10 23 -3C22 -9 20 -13 16 -15C12 -12 8 -14 6 -17C2 -13 -4 -13 -7 -17C-10 -13 -15 -12 -17 -15C-20 -12 -22 -8 -23 -3Z',
  bob: 'M-24 -3C-25 -26 -14 -35 4 -35C18 -35 25 -22 24 -3C21 -12 17 -18 10 -21C2 -13 -14 -12 -24 -3Z',
  bun: 'M-23 -1C-27 -24 -16 -37 0 -37C16 -37 27 -24 23 -1C21 -11 16 -18 5 -22C-2 -16 -16 -14 -23 -1Z',
}

interface HeadProps {
  look: Look
  /** From -1 (looks to the left) to 1 (looks to the right). */
  turn?: number
}

/** Hair behind the shoulders. Goes under the coat, the Head goes over it. */
function HairBehind({ hair, hairColour }: Look) {
  return (
    <>
      {backHair[hair] && <path d={backHair[hair]} fill={hairColour} />}
      {hair === 'bun' && <circle cx="0" cy="-42" r="12" fill={hairColour} />}
    </>
  )
}

/** Neck and head. The middle of the face is at 0,0. */
export function Head({ look, turn = 0 }: HeadProps) {
  const { hair, hairColour, face, shade, beard, glasses, lightSmile = beard } = look
  return (
    <>
      <path d="M-11 20H11V46C8 55 -8 55 -11 46Z" fill={shade} />
      {turn > -0.5 && <circle cx="-22.5" cy="3" r="4.6" fill={shade} />}
      {turn < 0.5 && <circle cx="22.5" cy="3" r="4.6" fill={shade} />}
      <path d="M-22 -8C-22 -32 22 -32 22 -8V4C22 22 10 32 0 32C-10 32 -22 22 -22 4Z" fill={face} />
      {beard && (
        <path
          d="M-22 1C-20 8 -16 12 -9 10.5C-4 8.5 4 8.5 9 10.5C16 12 20 8 22 1V5C22 23 10 33.5 0 33.5C-10 33.5 -22 23 -22 5Z"
          fill={hairColour}
        />
      )}
      <path d={frontHair[hair]} fill={hairColour} />
      <g transform={turn ? `translate(${turn * 5} 0)` : undefined}>
        <path d="M-14 -5.5C-12 -7.5 -7 -7.5 -5 -5.5M5 -5.5C7 -7.5 12 -7.5 14 -5.5" stroke={hairColour} className={styles.brow} />
        <circle cx="-9" cy="1" r="2" className={styles.eye} />
        <circle cx="9" cy="1" r="2" className={styles.eye} />
        <path d={turn > 0 ? 'M0 2C0 6 3 7.5 -1 8' : 'M0 2C0 6 -2 7.5 1.5 8'} stroke={shade} className={styles.nose} />
        <path d="M-7 16C-3.5 20 3.5 20 7 16" className={lightSmile ? styles.smileLight : styles.smile} />
        {glasses && (
          <path
            d={`M-16 -3.5H-3.5V2C-3.5 8 -16 8 -16 2ZM3.5 -3.5H16V2C16 8 3.5 8 3.5 2ZM-3.5 -1H3.5M-16 -2L${-22 - turn * 5} -3.5M16 -2L${22 - turn * 5} -3.5`}
            className={styles.glasses}
          />
        )}
      </g>
    </>
  )
}

/** A person from the front down to the desk. The middle of the face is at 0,0 and the shoulders end at y 114. */
export function Person({ look }: { look: Look }) {
  const { coat, fold } = look
  return (
    <g>
      <HairBehind {...look} />
      <path d="M-68 114C-69 68 -45 54 -15 46H15C45 54 69 68 68 114Z" fill={coat} />
      <path d="M-45 114C-45 100 -43 90 -39 82M45 114C45 100 43 90 39 82" className={styles.fold} stroke={fold} />
      <path d="M-17 45L0 74L17 45L11 40H-11Z" className={styles.shirt} />
      <path d="M-17 45L-23 54L-7 78L0 74ZM17 45L23 54L7 78L0 74Z" fill={fold} />
      <Head look={look} />
    </g>
  )
}
