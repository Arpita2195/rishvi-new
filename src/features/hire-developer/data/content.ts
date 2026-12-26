import type { TextItem } from '@/shared/types/content'

/** The page's words, as on rishvi.co.uk/hire-developer/ */
export const whyHire = {
  kicker: 'Hire Developer',
  heading: 'Why Hire Developers from Us?',
  // The live page shows this paragraph twice
  text: 'At Rishvi, we provide talented and experienced developers to help you turn your ideas into reality. Whether you’re a startup, small business, or an enterprise, our developers are equipped to deliver tailored solutions that align with your business objectives.',
  button: 'Contact Us',
}

export const journey = {
  kicker: 'How It Works',
  heading: 'Hire Skilled Developers for Your Projects',
  lead: 'Offering tailored solutions to meet your unique needs with our featured services.',
}

export const steps: TextItem[] = [
  {
    title: 'Tell Us Your Requirements',
    text: 'Share your project details, goals, challenges, timelines, budget, and preferred technologies.',
  },
  {
    title: 'Get Matched with Developers',
    text: 'Based on your requirements, we’ll recommend the best-suited developers for your project.',
  },
  {
    title: 'Start Your Project',
    text: 'Begin with a free consultation, review the roadmap, and kickstart your development.',
  },
  {
    title: 'Monitor Progress',
    text: 'Track progress through regular updates, detailed reports, demos, and thorough testing phases.',
  },
]

export const faq = {
  kicker: 'FAQ',
  heading: 'Frequently Asked Questions',
  lead: 'Offering tailored solutions to meet your unique needs with our featured services.',
}

export interface Question {
  title: string
  text?: string
  /** Continues the text with a link to the contact page. */
  link?: string
  after?: string
  points?: string[]
}

export const questions: Question[] = [
  {
    title: '1. What types of developers can I hire?',
    text: 'We offer developers specializing in various technologies, including:',
    points: [
      'Frontend (React, Angular, Vue.js)',
      'Backend (PHP, Laravel, Node.js, Python)',
      'Full-stack developers',
      'E-commerce (Shopify, WooCommerce, Magento, Bigcommerce)',
    ],
  },
  {
    title: '2. What are your hiring models?',
    text: 'You can hire developers based on your needs:',
    points: [
      'Hourly Basis: Ideal for short-term tasks or ongoing support.',
      'Part-Time: Perfect for mid-level projects with flexible requirements.',
      'Full-Time: Best for long-term projects needing dedicated resources.',
    ],
  },
  {
    title: '3. How do you ensure quality and reliability?',
    text: 'We follow a strict hiring process, ensuring all developers have:',
    points: [
      'Verified expertise and certifications.',
      'Extensive project experience.',
      'Regular performance reviews and updates to maintain quality.',
    ],
  },
  {
    title: '4. What is the process for hiring a developer?',
    points: [
      'Step 1: Share your project requirements and goals.',
      'Step 2: We shortlist developers that match your needs.',
      'Step 3: Conduct interviews to evaluate their skills.',
      'Step 4: Select a developer and start your project.',
    ],
  },
  {
    title: '5. How do I monitor the progress of my project?',
    text: 'We ensure transparent communication through:',
    points: [
      'Daily or weekly updates.',
      'Project management tools like Trello, Jira, or Asana.',
      'Regular demo sessions and milestone tracking.',
    ],
  },
  {
    title: '6. Can I scale my team later?',
    text: 'Absolutely! You can scale up or down based on your project requirements. We make the process seamless and flexible.',
  },
  {
    title: '7. What if I am not satisfied with the developer?',
    text: 'Your satisfaction is our priority. If you’re not happy, we can replace the developer with someone more suited to your needs.',
  },
  {
    title: '8. How do I get started?',
    // The words "contact us" are a link
    text: 'Simply ',
    link: 'contact us',
    after: ' through our form, email, or phone. Share your requirements, and we’ll guide you through the hiring process step by step.',
  },
  {
    title: '9. What is the cost of hiring a developer?',
    text: 'The cost varies depending on the developer’s expertise, technology, and the hiring model. Contact us for a customized quote tailored to your needs.',
  },
  {
    title: '10. Do your developers work in my time zone?',
    text: 'Yes, our developers can work in your preferred time zone to ensure seamless communication and collaboration, regardless of your location.',
  },
]
