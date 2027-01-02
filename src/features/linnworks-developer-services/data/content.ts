import type { TextItem } from '@/shared/types/content'

/** The page's words, exactly as on rishvi.co.uk/linnworks-developer-services/ */
export const intro = {
  kicker: 'Linnworks Developer Services',
  heading: 'Linnworks Developers for Your Whole Project',
  paragraphs: [
    'Unlock the full potential of Linnworks with Rishvi Ltd’s dedicated Linnworks Developer Services. As a trusted Linnworks Certified Partner, we specialize in creating tailored solutions to streamline your e-commerce operations, boost efficiency, and drive growth.',
    'Rishvi Ltd is a trusted name in e-commerce solutions, offering expertise in Linnworks, inventory management, and integration services. Our team of experienced developers is committed to helping businesses streamline their operations and achieve their growth goals.',
  ],
  button: 'Hire Developers',
}

interface CardSection {
  kicker: string
  heading: string
  items: TextItem[]
}

export const whyChoose: CardSection = {
  kicker: 'Why Us',
  heading: 'Why Choose Rishvi Ltd for Linnworks Development?',
  items: [
    {
      title: 'Expertise in Custom Integrations',
      text: 'Connect Linnworks with your existing tools, platforms, or APIs. Whether it’s CRM, ERP, or third-party software, we build integrations that fit your unique requirements.',
    },
    {
      title: 'Tailored Automation',
      text: 'Eliminate repetitive tasks with custom scripts and workflows designed to optimize your processes, minimize errors, and save time.',
    },
    {
      title: 'Advanced Reporting Solutions',
      text: 'Gain actionable insights with custom dashboards and reports that help you track key metrics and make data-driven decisions.',
    },
    {
      title: 'Multi-Channel Expertise',
      text: 'Maximize sales by managing your inventory, listings, and orders across multiple sales channels, including Amazon, eBay, Shopify, and more.',
    },
    {
      title: 'Proven Track Record',
      text: 'Our success stories and long-standing client relationships speak to our ability to deliver innovative solutions that exceed expectations.',
    },
    {
      title: 'Ongoing Support and Maintenance',
      text: 'Enjoy peace of mind with reliable technical support, troubleshooting, and updates to ensure your Linnworks setup stays optimized.',
    },
  ],
}

export const howWeWork = {
  kicker: 'Our Process',
  heading: 'How We Work',
  lead: 'Every project follows the same five steps, so you always know what happens next.',
}

export const steps: TextItem[] = [
  {
    title: '1. Consultation',
    text: 'We understand your business needs and identify gaps in your current setup.',
  },
  {
    title: '2. Proposal',
    text: 'Provide a detailed project plan with timelines, deliverables, and costs.',
  },
  {
    title: '3. Development',
    text: 'Design and implement solutions tailored to your requirements.',
  },
  {
    title: '4. Testing',
    text: 'Conduct rigorous testing to ensure seamless functionality.',
  },
  {
    title: '5. Deployment',
    text: 'Launch the solution and provide comprehensive support to ensure success.',
  },
]

export const services: CardSection = {
  kicker: 'Services',
  heading: 'Our Linnworks Development Services',
  items: [
    {
      title: 'Custom Integration Development',
      text: 'We develop robust integrations to connect Linnworks with third-party systems, including Payment Gateways, Shipping Carriers, Marketplaces and Platforms',
    },
    {
      title: 'Plugin and Module Development',
      text: 'Need a specific feature that Linnworks doesn’t offer out of the box? We build custom plugins and modules to expand the platform’s capabilities.',
    },
    {
      title: 'Workflow Automation',
      text: 'Streamline processes like stock management, order routing, and email notifications using tailored Linnworks workflows and rules.',
    },
    {
      title: 'Data Migration and Syncing',
      text: 'Switching to Linnworks? We ensure a smooth migration of your data, including inventory, orders, and customer details, with zero disruptions.',
    },
    {
      title: 'Custom Reporting Dashboards',
      text: 'Create insightful, easy-to-use dashboards that consolidate data from various sources, empowering you to make informed decisions.',
    },
    {
      title: 'Inventory Optimization Services',
      text: 'Optimize stock levels with smart inventory management solutions that reduce waste, prevent stockouts, and improve overall efficiency.',
    },
  ],
}
