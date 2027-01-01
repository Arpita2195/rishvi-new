import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const virtualServices: MarketingPage = {
  path: routes.virtualServices,
  seoTitle: 'Virtual Assistants for Online Shops | Rishvi',
  description:
    'Virtual assistants for product listings, orders, customer service and stock. Hand over the repeated work of your online shop to Rishvi.',
  title: 'Virtual Services',
  ctaHeading: 'Which Tasks Would You Like to Hand Over?',
  blocks: [
    {
      type: 'story',
      flip: true,
      kicker: 'Virtual Services',
      heading: 'Virtual Assistants for Your Online Shop',
      parts: [
        {
          paragraphs: [
            '**Our virtual e-commerce assistant does all the “hard work” remotely** and gives you the freedom to “work” in the store.',
            'An online shop has many small tasks that come back every day: new products, prices, orders and questions from customers. Each one is quick, but together they fill the day and leave no time for growing the business.',
          ],
          drawing: 'assistant',
        },
        {
          paragraphs: [
            'A virtual assistant works for your shop from a distance. You choose the tasks and keep the decisions.',
            'Our assistants help with product research, spreadsheets, product pictures, listings, prices, stock, orders, returns, accounting and customer questions. **Your shop stays up to date while you work on other things.**',
          ],
          drawing: 'routine',
        },
      ],
    },
    {
      type: 'spotlight',
      plain: true,
      kicker: 'How We Can Help',
      heading: 'Tasks You Can Hand Over',
      lead: 'Choose single tasks or hand over a whole area. You can change the list at any time.',
      drawing: 'remoteTeam',
      items: [
        {
          title: 'Customer support',
          text: 'We answer questions before and after the order.',
        },
        {
          title: 'Order processing',
          text: 'We check, process and track your orders.',
        },
        {
          title: 'Unpaid orders and abandoned carts',
          text: 'We follow up orders that were started but not paid.',
        },
        {
          title: 'Price updates',
          text: 'We keep prices and product details correct on every channel.',
        },
        {
          title: 'Data cleaning',
          text: 'We correct old, double or incomplete product entries.',
        },
        {
          title: 'Offers and promotions',
          text: 'We create offers, start them on time and end them again.',
        },
        {
          title: 'Proofreading',
          text: 'We correct your product texts and pages.',
        },
        {
          title: 'On-page SEO',
          text: 'We improve titles, texts and descriptions for search engines.',
        },
        {
          title: 'Inbox management',
          text: 'We sort your emails and answer the routine ones.',
        },
        {
          title: 'Shop pages and categories',
          text: 'We adjust the theme, pages and categories of your shop.',
        },
      ],
    },
    {
      type: 'faq',
      who: 'lena',
      intro: {
        kicker: 'What we offer',
        heading: 'What Can an E-Commerce Virtual Assistant Do?',
        lead: 'Here are the answers to common questions before you hand over work.',
      },
      items: [
        {
          question: 'How can an assistant help me find products?',
          answer:
            'The assistant researches which products are in demand, compares suppliers and prices, and gives you a list to choose from. You decide what fits your brand and your customers.',
        },
        {
          question: 'Can an assistant look after my stock?',
          answer:
            'Yes. The assistant checks stock levels, warns you before an item runs out and points out items that do not sell. This helps you avoid both empty shelves and money tied up in stock.',
        },
        {
          question: 'Who adds and updates my products?',
          answer:
            'The assistant uploads new products, writes titles, sets prices and labels, and updates existing listings. You save the time these repeated steps take.',
        },
        {
          question: 'Can you write product descriptions?',
          answer:
            'Yes. We write descriptions that answer what a buyer wants to know and use the words people search for, so the product is easier to find on Google and on marketplaces.',
        },
        {
          question: 'Do you also answer my customers?',
          answer:
            'Yes. The assistant answers questions before and after the purchase, for example about delivery, returns and exchanges. Quick, friendly answers lead to better reviews.',
        },
      ],
    },
    {
      type: 'split',
      plain: true,
      kicker: 'First Steps',
      heading: 'How to Start With a Virtual Assistant',
      paragraphs: [
        'Are new products waiting to be listed? Do customers wait too long for an answer? Then it may be time to hand over some of the work.',
        'Write down what you do in a normal week and mark the tasks that someone else could do. Good candidates are **listings, product descriptions, customer questions and stock checks**. Start with one of them, agree on how it should be done, and add more once it works well.',
        'Tell us which tasks take up your time, and we will suggest how a virtual assistant can help.',
      ],
      drawing: {
        src: '/services/assistant-at-desk.webp',
        alt: 'A smiling woman with headphones works on a laptop at a desk with plants.',
        width: 1500,
        height: 1364,
      },
    },
  ],
}
