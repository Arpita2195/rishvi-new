import type { TextItem } from '@/shared/types/content'

/** The page's words, exactly as on rishvi.co.uk/about-us/ */
export const welcome = {
  kicker: 'About us',
  heading: 'Welcome to RISHVI LTD',
  paragraphs: [
    'Provide Solutions to improve upon and exploit the weaknesses of businesses to assure increased productivity and efficiency in resources utilization hence a steady growth.',
    'Thank you for visiting our website and we hope it is of interest to you. At Rishvi Ltd we have strong core values and believe that getting to know you and your business is fundamental to achieving successful outcomes.',
  ],
  button: 'Book a Free 30-Min Review',
  secondButton: 'Explore Services',
}

/** Under the buttons of the welcome text */
export const partnerLogos = [
  { image: '/uploads/linnworks-certified-black.webp', width: 153, height: 200, alt: 'Linnworks Certified Partner' },
  { image: '/uploads/iso-27001-logo.webp', width: 473, height: 473, alt: 'ISO/IEC 27001:2022 certified' },
  { image: '/uploads/cmmi-level-3-logo.webp', width: 680, height: 566, alt: 'CMMI Level 3' },
  { image: '/uploads/odoo-learning-partner-small.webp', width: 256, height: 128, alt: 'Odoo Learning Partner' },
]

export const founder = {
  kicker: 'Our Motive',
  heading: 'You Win We Win',
  paragraphs: [
    'As the founder of Rishvi Ltd, my mission has always been to empower businesses by simplifying complex digital challenges. We pride ourselves on not just delivering solutions, but building partnerships where your success is our priority. Every script we write and every integration we develop is tailored to meet your unique needs. We’re not just a service provider; we’re your strategic ally in driving innovation and growth. Let’s transform your business together, one solution at a time.',
    'At Rishvi Ltd, our philosophy is simple: ‘You Win, We Win.’ This principle drives everything we do. We believe in creating solutions that not only meet your needs but also propel your business forward. Our success is intrinsically linked to yours, which is why we approach every project with a deep commitment to your growth and success. Together, we navigate challenges, innovate, and achieve remarkable results. When you succeed, we succeed, because your victory is our greatest reward.',
  ],
  button: 'Contact Us',
}

export const visionMission = {
  heading: 'Our Vision & Mission',
  lead: 'Driving innovation and efficiency with tailored automation and technology solutions.',
  vision: {
    title: 'Our Vision',
    text: 'We aim to empower e-commerce businesses by simplifying complexity through automation, smart integrations, and innovative technology. Our vision is to create a future where every business can scale effortlessly with the right digital tools.',
  },
  mission: {
    title: 'Our Mission',
    text: 'Our mission is to deliver bespoke automation, integration, and software solutions that streamline operations and boost growth. By combining Linnworks expertise, Power Platform, and digital services, we help businesses save time, cut costs, and achieve sustainable success.',
  },
}

export const whyUs: { kicker: string; heading: string; items: TextItem[] } = {
  kicker: 'Why us',
  heading: 'Linnworks Integration Experts',
  items: [
    {
      title: 'Change Management',
      text: 'Navigate organizational change smoothly with expert guidance and proven change management strategies.',
    },
    {
      title: 'Strategic Marketing',
      text: 'Drive business growth with data-driven strategies and impactful strategic marketing solutions.',
    },
    {
      title: 'Training',
      text: 'Empower your team with comprehensive training programs designed to enhance skills and performance.',
    },
  ],
}

export const ourWork = {
  kicker: 'Our Work',
  heading: 'Explore Our Work',
}

export const values: TextItem[] = [
  {
    title: 'Build Clients For Life',
    text: 'We continually strive to develop software that empowers our clients to excel in their industries through streamlined operations.',
  },
  {
    title: 'Exceptional Customer Experience',
    text: 'Rapid Query Response, On-Time Project Delivery, Support',
  },
  {
    title: 'Strong Partnership',
    text: 'Openness, Trust, Communication, and Dedication.',
  },
]
