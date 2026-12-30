import { routes } from '@/shared/config/routes'
import type { Service } from '../home.types'

export const services: Service[] = [
  {
    title: 'Linnworks',
    description:
      'Linnworks automates and integrates your multichannel sales and inventory management seamlessly.',
    linkLabel: 'Explore our Linnworks Services',
    href: routes.linnworks,
    drawing: 'stock',
  },
  {
    title: 'Macros',
    description: 'Automate repetitive tasks and boost efficiency with custom macros tailored to your needs.',
    linkLabel: 'Explore our Linnworks Macros',
    href: routes.macros,
    drawing: 'automation',
  },
  {
    title: 'Odoo ERP Solutions',
    description:
      'Implement and optimize Odoo ERP to streamline operations, finance, sales, and inventory in one system.',
    linkLabel: 'Discover Odoo ERP Solutions',
    href: routes.odooPartner,
    drawing: 'apps',
  },
  {
    title: 'Digital Marketing',
    description:
      "Boost your brand's online presence and drive growth with expert digital marketing strategies.",
    linkLabel: 'Learn About Digital Marketing',
    href: routes.digitalMarketing,
    drawing: 'growth',
  },
  {
    title: 'Software Development',
    description:
      'Transform your ideas into reality with innovative and custom software development solutions.',
    linkLabel: 'Explore Software Development',
    href: routes.softwareDevelopment,
    drawing: 'laptop',
  },
  {
    title: 'Business Consultation',
    description: 'Empowering your business with expert advice and strategic insights for sustainable growth.',
    linkLabel: 'Get Expert Business Consultation',
    href: routes.businessConsultation,
    drawing: 'consultation',
  },
  {
    title: 'Website Development',
    description:
      'Creating custom, responsive websites that enhance user experience and elevate your online presence.',
    linkLabel: 'Discover Website Development',
    href: routes.websiteDevelopment,
    drawing: 'webShop',
  },
]
