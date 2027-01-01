import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const powerGovern: MarketingPage = {
  path: routes.powerGovern,
  seoTitle: 'Power Govern: Power Platform Governance | Rishvi',
  description:
    'Clear rules for your Microsoft Power Platform: who may build what, which data apps can use, and how you keep control.',
  title: 'Power Govern',
  parent: { label: 'Power Automate', path: routes.powerAutomate },
  ctaHeading: 'Bring Order to Your Power Platform',
  blocks: [
    {
      type: 'story',
      flip: true,
      kicker: 'Power Govern',
      heading: 'Keep Control of Your Power Platform',
      parts: [
        {
          paragraphs: [
            'When many people build apps and workflows, you need rules. We set up a **clear framework for your Power Platform**, install the Center of Excellence (COE) toolkit and check which connectors and extensions are safe to use.',
          ],
          drawing: 'govern',
        },
        {
          paragraphs: [
            'With these rules you **know which apps exist, who owns them and which data they use**. Policies stop sensitive data from leaving your company by mistake, and reports show what is used and what can be removed. This helps you meet your own rules and those of your industry without slowing down the people who build useful tools.',
          ],
          drawing: 'auditing',
        },
      ],
    },
    { type: 'others', group: 'powers' },
  ],
}
