import type { TextItem } from '@/shared/types/content'

/** The page's words. Rewritten for search in January 2027, so they differ from rishvi.co.uk/about-us/ on purpose. */
export const welcome = {
  kicker: 'About us',
  heading: 'Linnworks and E-commerce Specialists',
  paragraphs: [
    'Rishvi Ltd helps online sellers find what slows their business down and fix it. We connect their sales channels, stock, couriers and accounts, and automate the work in between.',
    'We are a Linnworks Certified Partner and an Odoo partner with offices in London and Ahmedabad. Every project starts with getting to know you and your business, because that is how we find the right solution.',
  ],
  button: 'Book a Free 30-Min Review',
  secondButton: 'Explore Services',
}

/** Under the buttons of the welcome text */
export const partnerLogos = [
  { image: '/uploads/linnworks-certified-black.webp', width: 153, height: 200, alt: 'Linnworks Certified Partner' },
  { image: '/uploads/iso-27001-logo.webp', width: 280, height: 280, alt: 'ISO/IEC 27001:2022 certified' },
  { image: '/uploads/cmmi-level-3-logo.webp', width: 280, height: 233, alt: 'CMMI Level 3' },
  { image: '/uploads/odoo-learning-partner-small.webp', width: 256, height: 128, alt: 'Odoo Learning Partner' },
]

export const founder = {
  kicker: 'Our Motive',
  heading: 'You Win We Win',
  paragraphs: [
    'As the founder of Rishvi Ltd, my mission has always been to empower businesses by simplifying complex digital challenges. Every script we write and every integration we develop is tailored to meet your unique needs.',
    'Our philosophy is simple: ‘You Win, We Win.’ Our success is intrinsically linked to yours, which is why we approach every project with a deep commitment to your growth and success. When you succeed, we succeed.',
  ],
  button: 'Contact Us',
}

export const visionMission = {
  heading: 'Our Vision & Mission',
  lead: 'Less manual work for online sellers, and systems that work together.',
  vision: {
    title: 'Our Vision',
    text: 'A future where every e-commerce business can grow without adding more manual work, because its sales channels, stock and accounts share the same information.',
  },
  mission: {
    title: 'Our Mission',
    text: 'To build automation, integrations and software that save our clients time and cost, with our knowledge of Linnworks, Odoo and Microsoft Power Platform.',
  },
}

export const whyUs: { kicker: string; heading: string; items: TextItem[] } = {
  kicker: 'Why us',
  heading: 'Why Online Sellers Choose Rishvi',
  items: [
    {
      title: 'Clear workflows',
      text: 'We look at how your orders, stock and shipping work today and plan the change with your team before we build anything.',
    },
    {
      title: 'Numbers you can use',
      text: 'With more than 850 scripts developed, we turn Linnworks data into reports on sales, stock and channels.',
    },
    {
      title: 'Training and support',
      text: 'We show your team how to use what we build and stay available when something needs to change.',
    },
  ],
}

export const partnerLead =
  'Rishvi has been a Linnworks Certified Partner since 2020. Here are the certificate and the partner badge.'

export const ourWork = {
  kicker: 'Our Work',
  heading: 'See Our Linnworks Apps and Integrations at Work',
}

export const values: TextItem[] = [
  {
    title: 'Clients for Life',
    text: 'We build software that keeps working as your business grows, and we stay with you after it goes live.',
  },
  {
    title: 'Exceptional Customer Experience',
    text: 'Quick answers to your questions, projects delivered on time and support afterwards.',
  },
  {
    title: 'Strong Partnership',
    text: 'We work with openness, trust, clear communication and dedication.',
  },
]
