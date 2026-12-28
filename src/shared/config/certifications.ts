interface Certificate {
  image: string
  width: number
  height: number
  alt: string
  text: string
}

export const certifications: readonly Certificate[] = [
  {
    image: '/uploads/iso-27001-logo.webp',
    width: 473,
    height: 473,
    alt: 'ISO Certified',
    text: 'We are ISO/IEC 27001:2022 certified, ensuring world-class information security management.',
  },
  {
    image: '/uploads/cmmi-level-3-logo.webp',
    width: 680,
    height: 566,
    alt: 'CMMI Level 3',
    text: 'We are a CMMI Level 3 certified organization, committed to continuous process improvement and quality delivery.',
  },
]
