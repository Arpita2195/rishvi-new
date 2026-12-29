import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const virtualServices: MarketingPage = {
  path: routes.virtualServices,
  seoTitle: 'Virtual Services | Remote Support and Solutions by Rishvi Ltd',
  description:
    'Rishvi Ltd offers a range of virtual services, including remote support and online solutions tailored to your business needs.',
  title: 'Virtual Services',
  blocks: [
    {
      type: 'story',
      flip: true,
      kicker: 'Services',
      heading: 'Virtual Services',
      parts: [
        {
          paragraphs: [
            '**Our virtual e-commerce assistant does all the “hard work” remotely** and gives you the freedom to “work” in the store.',
            'Making crazy money from the e-commerce business wasn’t too difficult when the competition wasn’t that big. But there have been many changes today as huge competitors like Amazon and eBay dominate the world of e-commerce. Finding the right product to sell is a major challenge for the e-commerce business these days. Other challenges include driving targeted traffic, acquiring and transforming high-quality leads, engaging with subscribers, retaining customers, and building a useful technology foundation.',
          ],
          drawing: 'assistant',
        },
        {
          paragraphs: [
            'Tasks such as order processing, inventory management, good customer service, and managing e-commerce websites are repetitive and usually take a considerable amount of time while you can’t focus on growing your business.',
            'E-Commerce Virtual Assistant (VA) provides product and research-based tasks, Excel work, product image editing, product listings, product listing optimization, price and inventory management, order fulfilment, returns and exchange processing, and accounting. And support customer care support. **Keep your store up to date 24 hours a day, 7 days a week.**',
          ],
          drawing: 'routine',
        },
      ],
    },
    {
      type: 'spotlight',
      plain: true,
      kicker: 'How We Can Help',
      heading: 'Virtual Services',
      lead: 'Expand your reach with flexible and efficient virtual services tailored to your needs.',
      drawing: 'remoteTeam',
      items: [
        {
          title: 'Customer support',
          text: 'Deliver exceptional experiences with responsive and reliable customer support.',
        },
        {
          title: 'Order processing',
          text: 'Streamline your operations with efficient and accurate order processing solutions.',
        },
        {
          title: 'Track unpaid orders and abandoned carts',
          text: 'Monitor unpaid orders and recover lost sales by tracking abandoned carts.',
        },
        {
          title: 'Price and information adjustments to ensure price integrity at all times',
          text: 'Maintain price integrity with accurate and timely price and information adjustments.',
        },
        {
          title: 'Data cleansing of existing entries and other online content',
          text: 'Ensure accuracy with thorough data cleansing of existing entries and online content.',
        },
        {
          title: 'Create, activate and maintain offers',
          text: 'Efficiently create, activate, and maintain offers to drive customer engagement.',
        },
        {
          title: 'Proof reading and editing',
          text: 'Enhance clarity and professionalism with precise proofreading and editing services.',
        },
        {
          title: 'On-page SEO',
          text: "Boost your website's visibility and rankings with expert on-page SEO optimization.",
        },
        {
          title: 'Inbox management',
          text: 'Streamline communication and stay organized with efficient inbox management.',
        },
        {
          title: 'Theme design and customization Page and category settings',
          text: 'Create a unique look with tailored theme design, customization, and category settings.',
        },
      ],
    },
    {
      type: 'faq',
      who: 'lena',
      intro: {
        kicker: 'What we offer',
        heading: 'What Does a Affordable Ecommerce Virtual Assistant Offer?',
        lead: 'ECommerce assistant offers far off help to Ecommerce commercial enterprise proprietors to assist them run their on line shops efficaciously and scale up their operations. Some of the offerings they provide include:',
      },
      items: [
        {
          question: 'Product Sourcing',
          answer:
            'You`ve were given to exhibit a great style of merchandise to your on line save to make your goal clients keen on it. At the identical time, they must healthy together along with your brand`s client personas. A reasonably-priced digital assistant is an professional at product sourcing and has an in-intensity know-how of the maximum in-call for merchandise. With their sturdy community of retailers, you will be capable of placed your fingers at the maximum in-call for merchandise in bulk at aggressive expenses.',
        },
        {
          question: 'Inventory Management',
          answer:
            'Even If you’ve got the proper merchandise on your on line save, it isn`t clever to expect that income could come easy. Unless you’ve got your inventory in balance, you may usually have a tendency to both run out of it or have an excessive amount of it. Online private assistant offerings can assist hold your save stock in balance, and in turn, assist you keep away from big losses.',
        },
        {
          question: 'Product listing',
          answer:
            'The Repetitive duties of importing product titles, optimizing them, updating them, assigning expenses and labels can eat your valuable time that must be invested in making the commercial enterprise grow. A expert eCommerce digital assistant will assist you manipulate your product listings and replace them on time.',
        },
        {
          question: 'Catchy Product Descriptions',
          answer:
            'A Convincing product description, which additionally follows the brand new search engine optimization trends, can substantially seize the eye of your goal clients and enhance your product searchability. An eCommerce assistant can supply compelling product descriptions on your merchandise, even as additionally following the search engine optimization recommendations to assist them display up in Google seek results.',
        },
        {
          question: 'Handling purchaser service',
          answer:
            'The volume to which you may fulfill your clients even after the sale makes a decision the form of buying enjoy your clients will have. Positive purchaser critiques could have a enormous effect at the achievement of an internet promoting commercial enterprise due to the fact it’s far one of the key factors that clients search for and accept as true with earlier than they make a buy on line. An eCommerce digital assistant can offer pre- and post-income aid in your clients.',
        },
      ],
    },
    {
      type: 'split',
      plain: true,
      kicker: 'How we run business',
      heading: 'How Ecommerce Virtual Admin Assistant Runs Your Ecommerce Business Successfully',
      paragraphs: [
        'Are you also an online store owner who lags behind online listings? Or do you handle customer requests? Don’t forget that updating the list is also not in the middle.',
        'How often do online stores run out of stock? But do you run out of time and often avoid repetitive tasks? Ecommerce virtual assistants are useful for tasks such as **listing, creating product descriptions, solving customer problems, managing inventory**, and above all, they will help you. Once you’ve decided what you need to do to start a online store, it’s time to choose a task that isn’t worth the time and effort. Decide and delegate tasks that don’t need to be done. That’s what the first rule of management says.',
        'You can contact us for expert personal assistant services to handle all the repetitive manual tasks of your Ecommerce store.',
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
