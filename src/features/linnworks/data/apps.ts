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
  lead: 'We are UK based company who have achieved experience in diversified areas of experience. We are a certified Linnworks partner, gained more than 13 years of experience in Linnworks by delivering 850+ custom scripts and 500 macros and 100+ customisation for our clients.',
}
const titles = (...list: string[]): Feature[] => list.map(title => ({ title, points: [] }))

/** As on rishvi.co.uk/linnworks/hyperstock-inventory-management/ */
export const hyperStock = {
  slug: 'hyperstock-inventory-management',
  name: 'HyperStock Inventory Management',
  metaTitle: 'HyperStock Inventory Management',
  metaDescription:
    'Rishvi Ltd offers HyperStock Inventory Management solutions to streamline and optimize your inventory processes.',
  intro: {
    kicker: 'Hyperstock',
    heading: 'Features of Hyperstock',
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
  metaTitle: 'HyperLook for Linnworks | Rishvi Ltd',
  metaDescription:
    'Rishvi Ltd offers HyperLook for Linnworks, providing advanced data integration and visualization solutions.',
  intro: {
    kicker: 'HyperLook For Linnworks',
    heading: 'Optimize insights with HyperLook for Linnworks',
    paragraphs: [
      'Hyperlook, an app that allows you to view analytical data on a mobile device, is a valuable tool for individuals and businesses looking to access and make informed decisions based on data while on the go. We don’t cost the earth; we charge very minimal based on the criteria for your fixes you want. We are open to face any challenge and give you the best.',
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
        text: 'Graphical Representation of AOV, Revenue by day, week, month Hyperlook allows users to create their own dashboards.',
        image: screen('dashboard', 'HyperLook dashboard'),
      },
      { title: 'Open Order', text: 'Overview of open Orders Users can perform various actions in Open Orders section.', image: screen('open-order', 'Open Order') },
      { title: 'Process Order', text: 'Overview of Processed Orders Users can perform various actions in the Processed Orders section.', image: screen('process-order', 'Process Order') },
      { title: 'Total Orders', text: 'It offers key insights into which sales channels are driving the highest number of total orders.', image: screen('total-orders', 'Total Orders') },
      { title: 'Total Sales', text: 'It provides valuable insights into which sales channels are generating the most revenue.', image: screen('total-sales', 'Total Sales') },
      { title: 'Sales by Location', text: 'Valuable insights into which countries are generating the most orders and revenue.', image: screen('sales-by-location', 'Order by Country') },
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
  metaTitle: 'Revolutionizing Inventory Management',
  metaDescription:
    'Rishvi Ltd is at the forefront of revolutionizing inventory management with advanced solutions that streamline processes and enhance efficiency.',
  intro: {
    kicker: 'Hyperstock',
    heading: 'Revolutionizing Inventory Management',
    paragraphs: [
      'Hyperstock, which helps you maximize your warehouse efficiency through an app where you can track entire inventory in a single dashboard and can see real time analytics which helps you manage inventory levels and make concrete decisions out of it.',
      'Streamline Your Operations: Managing inventory across multiple online sales channels can quickly become a complex and challenging task. Each e-commerce platform, marketplace, or physical store may have different inventory levels and requirements. This is where a single inventory dashboard comes into play.',
    ],
  },
  efficient: {
    kicker: 'Our App',
    heading: 'Efficient Inventory Management:',
    lead: 'As businesses expand and grow, tracking inventory across multiple locations becomes increasingly challenging yet crucial.',
    items: [
      { title: 'Optimized Supply Chain', points: ['When your business operates from multiple locations, understanding the inventory at each site allows you to optimize your supply chain, reduce lead times, and efficiently meet customer demands.'] },
      { title: 'Reduced Stockouts', points: ['By having real-time visibility into stock levels across all locations, you can minimize the risk of running out of popular products, which can result in lost sales and frustrated customers.'] },
      { title: 'Improved Customer Service', points: ['Accurate tracking enables you to fulfil orders from the nearest location, reducing shipping costs and delivery times, which leads to improved customer satisfaction.'] },
      { title: 'Cost Efficiency', points: ['Efficiently managing inventory across multiple locations can reduce storage and carrying costs, ensuring that you only stock what’s necessary where it’s needed.'] },
      { title: 'Data-Driven Decisions', points: ['Access to consolidated data across locations empowers you to make data-driven decisions, optimize restocking schedules, and plan for seasonal demand fluctuations.'] },
      { title: 'Adding and Updating Item Details', points: ['One of the most effective ways to achieve this is by adding and regularly updating item details, including high-quality images.'] },
    ],
  },
  about: {
    kicker: 'Inventory Management',
    heading: 'Revolutionizing Inventory Management',
    paragraphs: [
      'Work within 1 day SLA providing quick responses. We create a solution that addresses important problems for the benefit of your organisation while considering the perspectives of your end users and their areas of pain. We’ve been there and done for it, we maintain communication with consumers using media and methods that provide performance, accuracy, and transparency while being practical for all time zones worldwide.',
      'We’re chosen by professionals based on our past work history and the results we have delivered.',
      'We know Digital, we have upgraded ourselves with the trends and ideology which works with the market.',
      'We don’t cost the earth; we charge very minimal based on the criteria for your fixes you want. We are open to face any challenge and give you the best.',
      'We understand brand, currently we are working with multiple brands into different categories, and we are delivering our best. So far, none of our clients are disappointed with the type of services we provide.',
      'We’re extremely easy to work with, we believe in Trustability, Efficiency & Transparency.',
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
