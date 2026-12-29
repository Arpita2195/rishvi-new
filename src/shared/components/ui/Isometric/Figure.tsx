const looks = {
  dark: { face: '#e3ab84', hair: '#33262b' },
  brown: { face: '#f0bf9c', hair: '#7a4a2c' },
  black: { face: '#8f5b3e', hair: '#3a2a2e' },
} as const

export type FigureLook = keyof typeof looks

/** Somebody from far away: legs, a coat and a head, standing at 0, 0. */
export function Figure({ look, coat }: { look: FigureLook; coat: string }) {
  const { face, hair } = looks[look]
  return (
    <>
      <ellipse rx="13" ry="6" fill="var(--navy)" opacity="0.12" />
      <path d="M-6 0V-13H6V0H1.5V-10H-1.5V0Z" fill="var(--navy)" />
      <path d="M-9 -12V-27C-9 -35 9 -35 9 -27V-12Z" fill={coat} />
      <circle cy="-39" r="7.5" fill={face} />
      <path d="M-7.8 -38C-9 -50 9 -50 7.8 -38C4 -43 -3 -43 -7.8 -38Z" fill={hair} />
    </>
  )
}
