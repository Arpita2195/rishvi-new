import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const powerGovern: MarketingPage = {
  path: routes.powerGovern,
  seoTitle: 'Power Govern Governance & Compliance | Rishvi Ltd',
  description: 'Rishvi Ltd offers Power Govern solutions for advanced governance and compliance management.',
  title: 'Power Govern',
  parent: { label: 'Power Automate', path: routes.powerAutomate },
  blocks: [
    {
      type: 'story',
      flip: true,
      kicker: 'Power Govern',
      heading: 'Ensure compliance and data security with Power Govern.',
      parts: [
        {
          paragraphs: [
            'Take control with Power Govern. We establish a **robust governance framework**, provide you with a Center of Excellence (COE) toolkit, and evaluate connectors and custom extensions. With our expertise, you can ensure that your Power Platform is not just powerful but also well-managed.',
          ],
          drawing: 'govern',
        },
        {
          paragraphs: [
            'Power Govern is a comprehensive solution designed to enhance your organization’s governance and data management practices. It provides the tools needed to **ensure compliance with industry regulations, maintain data integrity, and safeguard sensitive information**. With Power Govern, you can automate policy enforcement, monitor data usage, and manage risks proactively. The platform’s robust reporting and auditing features offer transparency and accountability across all levels of your organization. Whether you’re managing internal data or dealing with external regulations, Power Govern helps you stay in control.',
          ],
          drawing: 'auditing',
        },
      ],
    },
    { type: 'others', group: 'powers' },
  ],
}
