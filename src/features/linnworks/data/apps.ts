import type { Feature, Picture, Step } from '../linnworks.types'

const picture = (path: string, width: number, height: number, alt: string): Picture => ({
  src: `/linnworks/${path}.webp`,
  width,
  height,
  alt,
})
/** One file for each width a picture is shown in: a browser that shrinks a large picture blurs its small text. */
const inWidths = (path: string, widths: number[], ratio: number, alt: string, sizes: string): Picture => {
  const largest = Math.max(...widths)
  return {
    ...picture(`${path}-${largest}`, largest, Math.round(largest * ratio), alt),
    srcSet: widths.map(width => `/linnworks/${path}-${width}.webp ${width}w`).join(', '),
    sizes,
  }
}
const stock = (name: string, width: number, height: number, alt: string) =>
  picture(`hyperstock-inventory-management/${name}`, width, height, alt)
const look = (name: string, width: number, height: number, alt: string) =>
  picture(`hyperlook-for-linnworks/${name}`, width, height, alt)

const whyUs = {
  kicker: 'Why Us',
  heading: 'Why Choose Us?',
  lead: 'We are a UK-based company and a certified Linnworks partner. In more than 13 years with Linnworks we have delivered 850+ custom scripts, 500 macros and 100+ customisations for our clients.',
}
const titles = (...list: string[]): Feature[] => list.map(title => ({ title, points: [] }))

/** As on rishvi.co.uk/linnworks/hyperstock-inventory-management/ */
export const hyperStock = {
  slug: 'hyperstock-inventory-management',
  name: 'HyperStock Inventory Management',
  metaTitle: 'HyperStock: Mobile Inventory App for Linnworks',
  metaDescription:
    'See and manage your Linnworks stock from a phone. Features, setup steps and how to get HyperStock from Rishvi.',
  intro: {
    kicker: 'Hyperstock',
    heading: 'HyperStock: the Stock App for Linnworks',
    list: [
      'Dashboard (Locations, Suppliers, and Categories)',
      'Inventory and their data management',
      'Pick Wave',
      'Purchase Order',
      'Update stock Level by Scan and Manually',
      'Stock Count',
      'Stock in',
      'Sub user and their Permission management',
    ],
    app: inWidths(
      'hyperstock-inventory-management/app',
      [620, 720, 775, 900, 1240, 1440],
      1662 / 2020,
      'Hyperstock App',
      '(min-width: 1700px) 720px, (min-width: 700px) 620px, calc(100vw - 40px)',
    ),
  },
  video: {
    kicker: 'Watch Now',
    heading: 'HyperStock Inventory Management',
    id: 'jynUdflvRME',
    poster: '/linnworks/hyperstock-inventory-management/video-poster.webp',
  },
  install: {
    heading: 'How to Install Hyperstock',
    lead: 'Hyperstock is designed to allow warehouse managers and staff to manage stock items on a mobile device for Linnworks. To install Hyperstock for Linnworks, you can follow these steps',
    url: 'https://play.google.com/store/apps/details?id=com.hyperstock',
    steps: [
      {
        title: 'Download the application from App Store or Play Store.',
        text: 'From the Sign-up page Connect to Linnworks.',
        image: stock('step-1', 375, 667, 'Hyperstock step 1'),
      },
      { title: 'Welcome Page will appear', image: stock('step-2', 375, 667, 'Hyperstock step 2') },
      { title: 'Click on the login page, Enter the email address', image: stock('step-3', 375, 667, 'Hyperstock step 3') },
      {
        title: 'Set your profile and password.',
        blocks: [
          { image: stock('step-4a', 375, 684, 'Hyperstock step 4, profile') },
          { image: stock('step-4b', 375, 667, 'Hyperstock step 4, password') },
        ],
      },
      { title: 'Log in to the application and Start using Hyperstock.', image: stock('step-5', 392, 800, 'Hyperstock step 5') },
    ] satisfies Step[],
  },
}

const phone = (name: string, alt: string) => look(name, 375, 812, alt)
const screen = (name: string, alt: string) => look(name, 900, 1452, alt)
/** The width of a phone on wide screens and laptops in pixels, and below that in parts of the screen. */
const phoneSizes = (wide: number, laptop: number, part: number) =>
  `(min-width: 1700px) ${wide}px, (min-width: 1200px) ${laptop}px, ${part}vw`

/** As on rishvi.co.uk/linnworks/hyperlook-for-linnworks/ */
export const hyperLook = {
  slug: 'hyperlook-for-linnworks',
  name: 'HyperLook For Linnworks',
  metaTitle: 'HyperLook: Sales Dashboard App for Linnworks',
  metaDescription:
    'See Linnworks sales, orders and revenue by channel and country on your phone. Screens, functions and setup steps.',
  intro: {
    kicker: 'HyperLook For Linnworks',
    heading: 'Your Linnworks Sales and Orders on Your Phone',
    paragraphs: [
      'HyperLook shows your Linnworks sales and order figures on your phone, so you can decide on facts when you are not at your desk. We don’t cost the earth. The price depends on what you want us to fix, and we are open to difficult tasks.',
    ],
  },
  whyUs: {
    ...whyUs,
    items: titles(
      'Preparing for your success',
      'We provide truly notable solutions',
      '13+ years of experience in Ecommerce',
    ),
  },
  /** The phones at the top, the one in front first. */
  phones: [
    inWidths('hyperlook-for-linnworks/top/start', [240, 292, 300, 480, 584, 900], 1452 / 900, 'HyperLook start screen', phoneSizes(292, 240, 45)),
    inWidths('hyperlook-for-linnworks/top/open-order', [200, 245, 250, 400, 490, 900], 1452 / 900, 'Open Order', phoneSizes(245, 200, 38)),
    inWidths('hyperlook-for-linnworks/top/total-sales', [200, 245, 250, 400, 490, 900], 1452 / 900, 'Total Sales', phoneSizes(245, 200, 38)),
  ],
  screens: {
    kicker: 'Explore HyperLook features',
    heading: 'Let’s see what Hyperlook has to offer!',
    items: [
      {
        title: 'Dashboard',
        text: 'See average order value and revenue by day, week and month, and create your own dashboards.',
        image: screen('dashboard', 'HyperLook dashboard'),
      },
      { title: 'Open Order', text: 'See all open orders and work on them directly in the app.', image: screen('open-order', 'Open Order') },
      { title: 'Process Order', text: 'See all processed orders and open their details.', image: screen('process-order', 'Process Order') },
      { title: 'Total Orders', text: 'See which sales channels bring the most orders.', image: screen('total-orders', 'Total Orders') },
      { title: 'Total Sales', text: 'See which sales channels bring the most revenue.', image: screen('total-sales', 'Total Sales') },
      { title: 'Sales by Location', text: 'See which countries bring the most orders and revenue.', image: screen('sales-by-location', 'Order by Country') },
    ],
  },
  install: {
    heading: 'How to install Hyperlook',
    lead: 'Hyperlook is a third-party app for Linnworks, a multi-channel eCommerce software. To install Hyperlook for Linnworks, you can follow these steps',
    steps: [
      {
        title: 'Download the application from App Store & Play Store.',
        text: 'From the Sign-up page Connect to Linnworks.',
        image: phone('step-2a', 'Hyperlook step 1'),
      },
      { title: 'Welcome Page will appear', image: phone('step-2', 'Hyperlook step 2') },
      { title: 'Click on the login page & Enter the email address and Password', image: phone('step-3', 'Hyperlook step 3') },
      { title: 'Set your profile and password.', image: phone('step-4', 'Hyperlook step 4') },
      { title: 'Login to application', image: phone('step-5', 'Hyperlook step 5') },
      { title: 'Start using HyperLook' },
    ] satisfies Step[],
  },
}

/** As on rishvi.co.uk/linnworks/revolutionizing-inventory-management/ */
export const revolutionizing = {
  slug: 'revolutionizing-inventory-management',
  name: 'Revolutionizing Inventory Management',
  metaTitle: 'Manage Stock in Several Locations | Rishvi',
  metaDescription:
    'How one dashboard for all locations and sales channels helps you avoid empty shelves and too much stock, with HyperStock for Linnworks.',
  intro: {
    kicker: 'Hyperstock',
    heading: 'One View of Your Stock in Every Location',
    paragraphs: [
      'HyperStock is an app that shows your whole stock in one dashboard. You see current figures for every location and can decide what to order, move or count.',
      'This matters most when you sell on several channels. Every marketplace, online shop and store takes items from the same stock, and it is easy to lose track. One dashboard keeps the figures together.',
    ],
  },
  efficient: {
    kicker: 'Our App',
    heading: 'What You Gain With Several Locations',
    lead: 'The more places you store goods, the more a clear overview is worth.',
    items: [
      { title: 'Optimized Supply Chain', points: ['When your business operates from multiple locations, understanding the inventory at each site allows you to optimize your supply chain, reduce lead times, and efficiently meet customer demands.'] },
      { title: 'Reduced Stockouts', points: ['By having real-time visibility into stock levels across all locations, you can minimize the risk of running out of popular products, which can result in lost sales and frustrated customers.'] },
      { title: 'Improved Customer Service', points: ['Accurate tracking enables you to fulfil orders from the nearest location, reducing shipping costs and delivery times, which leads to improved customer satisfaction.'] },
      { title: 'Cost Efficiency', points: ['Efficiently managing inventory across multiple locations can reduce storage and carrying costs, ensuring that you only stock what’s necessary where it’s needed.'] },
      { title: 'Data-Driven Decisions', points: ['Access to consolidated data across locations empowers you to make data-driven decisions, optimize restocking schedules, and plan for seasonal demand fluctuations.'] },
      { title: 'Adding and Updating Item Details', points: ['Add and update item details and pictures in the app, so your team recognises every item at once.'] },
    ],
  },
  about: {
    kicker: 'Our Service',
    heading: 'How We Work With You',
    paragraphs: [
      'We answer within one working day. We look at the problem from the side of the people who use the system every day and keep you informed in a way that suits your time zone.',
      'Our clients choose us because of our past work and the results we have delivered.',
      'We keep up with new tools and with changes in the market.',
      'We don’t cost the earth. The price depends on what you want us to fix, and we are open to difficult tasks.',
      'We understand brands. At present we work with several brands in different product categories.',
      'We are easy to work with: reliable, efficient and open.',
    ],
  },
  whyUs: {
    ...whyUs,
    items: titles(
      'Preparing for your success',
      'We provide truly notable solutions.',
      '13+ years of experience in Ecommerce',
    ),
  },
  benefits: {
    content: { kicker: 'Benefits', heading: 'Benefits of Using App' },
    items: [
      { title: 'Centralization', text: 'A single dashboard consolidates all your inventory information, including product details, stock levels, and pricing. This centralization simplifies tracking and management.' },
      { title: 'Error Reduction', text: 'Manual data entry and management often lead to errors. A single dashboard reduces the risk of inaccuracies, ensuring that your inventory data remains consistent and reliable.' },
      { title: 'Real-time Updates', text: 'With integration between your sales channels and the dashboard, you can access real-time updates on stock levels. This means you can respond promptly to changes in demand or supply.' },
      { title: 'Efficiency', text: 'Reconciling inventory from a single dashboard streamlines your operational processes. You can efficiently manage multiple tasks such as order fulfillment, restocking, and forecasting from one central location.' },
    ],
  },
}
