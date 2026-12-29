import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const powerMigrate: MarketingPage = {
  path: routes.powerMigrate,
  seoTitle: 'Power Migrate | Seamless Data Migration Solutions by Rishvi Ltd',
  description: 'Rishvi Ltd provides Power Migrate solutions for seamless data migration.',
  title: 'Power Migrate',
  parent: { label: 'Power Automate', path: routes.powerAutomate },
  blocks: [
    {
      type: 'stage',
      kicker: 'Power Migrate',
      heading: 'Power Migrate simplifies and secures data migration across platforms.',
      drawing: 'migration',
      texts: [
        'Transition seamlessly with Power Migrate. We handle the **migration of manual processes, RPA, Nintex, K2, and other systems**. Through Intelligent Automation, we optimize processes and integrate your systems for maximum efficiency and productivity.',
        'Power Migrate is designed to make data migration seamless and secure. Whether you’re moving data between systems, upgrading platforms, or consolidating databases, Power Migrate handles the complexities with ease. It **ensures data integrity and minimizes downtime**, so your operations remain uninterrupted. With automated processes and advanced validation checks, Power Migrate reduces the risks associated with data transfer. The platform is adaptable to various environments, making it suitable for projects of any scale. Power Migrate ultimately streamlines the transition, allowing your business to continue evolving without data loss or disruption.',
      ],
    },
    { type: 'others', group: 'powers' },
  ],
}
