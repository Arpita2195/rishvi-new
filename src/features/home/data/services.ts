import { routes } from '@/shared/config/routes'
import type { Service } from '../home.types'

export const services: Service[] = [
  {
    title: 'Linnworks',
    description:
      'Linnworks automates and integrates your multichannel sales and inventory management seamlessly.',
    linkLabel: 'Explore our Linnworks Services',
    href: routes.linnworks,
    icon: 'workflow',
    photo: { src: '/home/services/linnworks.webp', alt: 'Scanning a product in a warehouse' },
  },
  {
    title: 'Macros',
    description: 'Automate repetitive tasks and boost efficiency with custom macros tailored to your needs.',
    linkLabel: 'Explore our Linnworks Macros',
    href: routes.macros,
    icon: 'macro',
    photo: { src: '/home/services/macros.webp', alt: 'Macro code on a laptop' },
  },
  {
    title: 'Odoo ERP Solutions',
    description:
      'Implement and optimize Odoo ERP to streamline operations, finance, sales, and inventory in one system.',
    linkLabel: 'Discover Odoo ERP Solutions',
    href: routes.odooPartner,
    icon: 'boxes',
    photo: { src: '/home/services/odoo.webp', alt: 'The apps of Odoo on a screen' },
  },
  {
    title: 'Digital Marketing',
    description:
      "Boost your brand's online presence and drive growth with expert digital marketing strategies.",
    linkLabel: 'Learn About Digital Marketing',
    href: routes.digitalMarketing,
    icon: 'megaphone',
    photo: { src: '/home/services/digital-marketing.webp', alt: 'Marketing figures on a laptop' },
  },
  {
    title: 'Software Development',
    description:
      'Transform your ideas into reality with innovative and custom software development solutions.',
    linkLabel: 'Explore Software Development',
    href: routes.softwareDevelopment,
    icon: 'code',
    photo: { src: '/home/services/software-development.webp', alt: 'Program code on a monitor' },
  },
  {
    title: 'Business Consultation',
    description: 'Empowering your business with expert advice and strategic insights for sustainable growth.',
    linkLabel: 'Get Expert Business Consultation',
    href: routes.businessConsultation,
    icon: 'lightbulb',
    photo: { src: '/home/services/business-consultation.webp', alt: 'Consultants discussing business charts on a laptop' },
  },
  {
    title: 'Website Development',
    description:
      'Creating custom, responsive websites that enhance user experience and elevate your online presence.',
    linkLabel: 'Discover Website Development',
    href: routes.websiteDevelopment,
    icon: 'globe',
    photo: { src: '/home/services/website-development.webp', alt: 'A website by Rishvi on a monitor, a laptop, a tablet and a phone' },
  },
]
