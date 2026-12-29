import { CalendarRange, Clock } from 'lucide-react'
import type { AccordionItem } from '@/shared/components/ui/Accordion'
import { pageHref, routes } from '@/shared/config/routes'
import styles from './support.module.css'

const booking = pageHref(routes.booking)

/** What both support plans include. */
const planItems = [
  'Inventory Management Assistance',
  'Order Management & Fulfillment',
  'Shipping Integration Support',
  'Marketplace Integrations',
  'Custom Automation Workflows',
  'Configuration & Optimization',
  'Troubleshooting and Error',
  'Reporting & Analytics',
]

const faqs: AccordionItem[] = [
  {
    title: '1. How can I book a free Linnworks consultation?',
    content: (
      <p>
        You can book your free consultation by visiting our <a className={styles.link} href={booking}>Booking page</a> or contacting us
        directly. Our Linnworks experts will assess your needs and provide tailored guidance.
      </p>
    ),
  },
  {
    title: '2. What types of Linnworks support plans do you offer?',
    content: (
      <p>
        We offer both monthly support plans for ongoing needs and hourly support plans for one-time assistance or
        occasional tasks.
      </p>
    ),
  },
  {
    title: '3. Can you help with integrating Linnworks with my e-commerce platforms?',
    content: (
      <p>
        Yes! We assist with integrating Linnworks with platforms like Amazon, eBay, Shopify, WooCommerce, and more. We
        also troubleshoot sync errors and optimize the integration for efficiency.
      </p>
    ),
  },
  {
    title: '4. What issues can you resolve in Linnworks?',
    content: (
      <>
        <p>We handle a variety of issues, including:</p>
        <ul className={styles.answers}>
          <li>Stock discrepancies</li>
          <li>Order sync errors</li>
          <li>Shipping label generation problems</li>
          <li>Automation rule errors</li>
          <li>API connection issues</li>
        </ul>
      </>
    ),
  },
  {
    title: '5. Do you offer custom Linnworks configurations?',
    content: (
      <p>
        Absolutely! We can set up custom workflows, automation rules, and integrations based on your unique business
        requirements.
      </p>
    ),
  },
  {
    title: '6. How do I know which support plan is right for my business?',
    content: (
      <p>
        During your free consultation, we will evaluate your needs and recommend the most suitable support plan, whether
        it’s a monthly plan for continuous support or an hourly plan for specific tasks.
      </p>
    ),
  },
  {
    title: '7. What are the benefits of Linnworks support from Rishvi Ltd?',
    content: (
      <ul className={styles.answers}>
        <li>Certified Expertise: Our team is Linnworks Certified.</li>
        <li>Flexible Plans: Choose what works best for you.</li>
        <li>Efficient Problem-Solving: Quick turnaround for issues.</li>
        <li>E-commerce Optimization: Improve efficiency and accuracy.</li>
      </ul>
    ),
  },
  {
    title: '8. How do I get started with your Linnworks support services?',
    content: (
      <p>
        Simply book your free consultation or contact us via our <a className={styles.link} href={pageHref(routes.contactUs)}>Contact page</a>,
        and we’ll help you get started.
      </p>
    ),
  },
]

export const support = {
  meta: {
    title: 'Linnworks Support Services - Tailored Plans & Free Consultation',
    description:
      'Need expert Linnworks support? Rishvi Ltd offers tailored monthly and hourly plans, including a FREE 1-hour Linnworks consultation.',
  },
  title: 'Linnworks Technical Support',
  intro: {
    kicker: 'Support',
    heading: 'Ready to Optimize Your Linnworks Experience?',
    paragraphs: [
      'Maximize your e-commerce potential with Rishvi Ltd’s professional Linnworks support services. As Linnworks Certified Partners, we specialize in seamless integrations, inventory management, and tailored support plans designed to keep your business running smoothly.',
      <>
        Book your <strong>FREE</strong> consultation today and discover how Rishvi Ltd can help you maximize your
        e-commerce operations.
      </>,
    ],
    action: { label: 'Schedule Your Free Consultation', href: booking },
    images: [
      {
        src: '/linnworks/technical-support/support-call.webp',
        alt: 'Technical support specialist on a phone call at a desk',
        width: 1600,
        height: 1068,
      },
      {
        src: '/linnworks/technical-support/support-headset.webp',
        alt: 'Support headset beside a laptop',
        width: 1200,
        height: 628,
      },
    ],
  },
  plans: {
    kicker: 'Our Plans',
    heading: 'Tailored Monthly and Hourly Support Plans',
    lead: 'We understand that every business is unique. Whether you need consistent support or occasional assistance, our flexible plans are designed to meet your specific needs:',
    note: 'Call for Discuss',
    action: { label: 'Book Now', href: booking },
    cards: [
      {
        title: 'Hourly Support Plans',
        text: 'Perfect for businesses requiring occasional or one-time expert support.',
        Icon: Clock,
        items: planItems,
      },
      {
        title: 'Monthly Support Plans',
        text: 'Perfect for ongoing Linnworks setup optimization and integration support.',
        Icon: CalendarRange,
        items: planItems,
      },
    ],
    image: {
      src: '/linnworks/technical-support/support-headphones.webp',
      alt: 'Support headphones resting on a keyboard',
      width: 1200,
      height: 628,
    },
  },
  why: {
    heading: 'Why Choose Rishvi Ltd for Linnworks Support?',
    image: {
      src: '/linnworks/technical-support/team.webp',
      alt: 'A smiling team putting their hands together',
      width: 1000,
      height: 470,
    },
    items: [
      { title: 'Certified Expertise', points: ['We are Linnworks Certified Partners with years of experience.'] },
      { title: 'Flexible Plans', points: ['Choose from monthly or hourly support options tailored to your needs.'] },
      {
        title: 'Integration Services',
        points: ['Optimize your inventory management, order processing, and e-commerce workflows.'],
      },
      { title: 'Reliable Assistance', points: ['Dedicated support to resolve issues quickly and efficiently.'] },
    ],
  },
  faq: { intro: { kicker: 'FAQ’s', heading: 'Frequently Asked Questions' }, items: faqs },
}
