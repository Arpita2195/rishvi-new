export const site = {
  name: 'Rishvi Hyper Commerce',
  url: 'https://rishvi.co.uk',
  linnworksCustomUrl: 'https://linnworkscustom.com/',
  email: 'info@rishvi.co.uk',
  phone: '02080503432',
  whatsapp: { label: '+44 20 8050 3432', href: 'https://api.whatsapp.com/send/?phone=442080503432' },
  /** The company's Tawk.to chat. Its script loads only when a visitor opens the chat (ContactCorner). */
  chatScript: 'https://embed.tawk.to/5bcb77f6b9993f2ada14fb0b/default',
  reviews: {
    trustpilot: 'https://uk.trustpilot.com/review/rishvi.co.uk',
    clutch: 'https://clutch.co/profile/rishvi#highlights',
  },
  logoWhite: '/logo-white.svg',
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/rishviltd/', icon: 'facebook' },
    { label: 'Instagram', href: 'https://www.instagram.com/rishviltd/?hl=en', icon: 'instagram' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/rishvi-ltd/', icon: 'linkedin' },
    { label: 'X', href: 'https://x.com/rishviltd', icon: 'x' },
  ],
} as const
