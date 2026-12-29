import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const powerBuild: MarketingPage = {
  path: routes.powerBuild,
  seoTitle: 'Power Build Custom App Development | Rishvi Ltd',
  description: 'Rishvi Ltd offers innovative Power Build solutions for custom application development.',
  title: 'Power Build',
  parent: { label: 'Power Automate', path: routes.powerAutomate },
  blocks: [
    {
      type: 'stage',
      kicker: 'Power Build',
      heading: 'Accelerate development with efficient and scalable tools',
      drawing: 'builder',
      texts: [
        'At Power Build, we’re all about creating. Our team specializes in **building apps, flows, chatbots, and dynamic dashboards**. We nurture citizen developers, guide you towards fusion development, and leverage AI models to make your Power Platform solutions truly remarkable.',
        'Power Build is a robust solution designed to streamline and accelerate your development process. It empowers teams to **create, test, and deploy applications efficiently** with powerful tools and automation features. Whether you’re building custom software or enhancing existing systems, Power Build offers the flexibility and scalability needed to meet your project’s demands. Optimize your development workflow and achieve faster, more reliable results with Power Build.',
      ],
    },
    { type: 'others', group: 'powers' },
  ],
}
