import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const powerSetup: MarketingPage = {
  path: routes.powerSetup,
  seoTitle: 'Power Setup System Configuration | Rishvi Ltd',
  description:
    'Rishvi Ltd offers Power Setup solutions for comprehensive system configuration and installation.',
  title: 'Power Setup',
  parent: { label: 'Power Automate', path: routes.powerAutomate },
  blocks: [
    {
      type: 'story',
      kicker: 'Power Setup',
      heading: 'Streamline and optimize your system setup',
      parts: [
        {
          paragraphs: [
            'Kickstart your journey with our Power Setup services. We offer an **Envisioning Workshop to shape your vision, identify use cases, set up the Power Platform, and create proof-of-concepts**. With a roadmap in hand, we guide you on a transformation journey that harnesses the full potential of Power Platform.',
          ],
          drawing: 'roadmap',
        },
        {
          paragraphs: [
            'Power Setup streamlines the configuration process, ensuring a smooth and efficient system deployment. Whether you’re implementing new software, hardware, or cloud solutions, Power Setup provides the tools needed to **customize and optimize settings for your specific needs**. With guided workflows and automation features, it reduces setup time and minimizes errors. Power Setup is designed to handle complex environments, allowing for scalable and flexible configurations that grow with your business. By simplifying the setup process, Power Setup ensures that your systems are up and running quickly, enabling you to focus on achieving your goals without unnecessary delays.',
          ],
          drawing: 'switches',
        },
      ],
    },
    { type: 'others', group: 'powers' },
  ],
}
