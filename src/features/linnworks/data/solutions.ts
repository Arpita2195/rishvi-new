import type { AppPageData, MacroPageData, Picture } from '../linnworks.types'

const picture = (path: string, width: number, height: number, alt: string): Picture => ({
  src: `/linnworks/${path}.webp`,
  width,
  height,
  alt,
})

/** As on rishvi.co.uk/linnworks/amazon-custom-information-to-notes/ */
export const amazonNotes: AppPageData = {
  slug: 'amazon-custom-information-to-notes',
  name: 'Amazon Custom Information to Notes',
  metaTitle: 'Amazon Custom Information to Linnworks Notes',
  metaDescription:
    'The eight steps that bring the text of a personalised Amazon item into the notes of the Linnworks order.',
  kicker: 'How It Works',
  heading: 'From the Amazon File to the Order Note in Eight Steps',
  intro: [
    'When a customer personalises an item on Amazon, the name, date or text is stored in a separate file. This automation reads the file and writes the details into the Linnworks order, where your team needs them.',
  ],
  list: [
    'Check Open Orders: Start by reviewing all open orders in the system.',
    'Identify Orders with Source Equal to Amazon: Filter out orders that have "Amazon" as the source.',
    'Check if Customization Info is Available in XML: For the identified Amazon orders, check whether customization information (like customer-specific details) is present in the XML data.',
    'Retrieve URL from XML: Extract the URL from the XML that contains the customization details.',
    'Extract Data from URL (like name, date, age, etc.): Access the URL to obtain the customer-specific information, such as their name, date, or other requested customizations.',
    'Remove Any Extra Code within the Details: Clean up the retrieved data by removing any unnecessary or irrelevant code that may be included.',
    'Save Customization Details as a Note in the Open Order: Record the cleaned-up customisation details as a note within the open order.',
    'Mark the Note as an External Note: Ensure the note is marked as an external note, making it accessible for further processing.',
  ],
  sections: [],
}

/** As on rishvi.co.uk/linnworks/active-ants-fulfilment/ */
export const activeAnts: AppPageData = {
  slug: 'active-ants-fulfilment',
  name: 'Active Ants Fulfilment',
  metaTitle: 'Active Ants Fulfilment Integration with Linnworks | Rishvi Ltd',
  metaDescription:
    'Automate order syncing, tracking updates, and stock control with Rishvi Ltd’s Active Ants fulfilment integration for Linnworks. Boost accuracy and efficiency.',
  kicker: 'Active Ants Fulfilment',
  heading: 'Seamless Fulfilment Automation with Active Ants Integration by Rishvi Ltd',
  intro: [
    'At Rishvi Ltd, our certified Linnworks integration expertise enables seamless connectivity with Active Ants, helping ecommerce businesses automate fulfilment operations with confidence. Whether you need to sync orders, track deliveries, or maintain accurate stock levels, our tailored integration ensures that your fulfilment process runs smoothly and efficiently.',
    'With a decade of experience and a deep understanding of warehouse operations, Rishvi Ltd empowers you to eliminate manual tasks, reduce fulfilment errors, and maintain marketplace compliance, all while delivering a better customer experience.',
  ],
  sections: [
    {
      kind: 'cards',
      kicker: 'Key Functionalities',
      heading: 'Fulfilment Features Powered by Active Ants Integration',
      items: [
        {
          title: 'Order Syncing',
          lead: 'Automatically sync orders from selected sales channels such as eBay, Amazon, or Magento to Active Ants at configurable intervals. Apply specific rules and filters to ensure only eligible orders are sent, based on:',
          points: ['Channel', 'Stock location', 'Order status'],
        },
        {
          title: 'Tracking Information Update',
          points: [
            'Seamlessly update Linnworks with tracking numbers once an order is processed by Active Ants. Frequency is configurable to comply with marketplace policies (e.g. same-day tracking for eBay).',
          ],
        },
        {
          title: 'Stock Synchronisation',
          points: [
            'Keep your stock levels accurate by synchronising inventory from Active Ants back to Linnworks. Configure update frequency to align with your business requirements and prevent overselling.',
          ],
        },
      ],
    },
    {
      kind: 'cards',
      kicker: 'Benefits',
      heading: 'Why Choose Active Ants Integration by Rishvi Ltd?',
      illustrated: true,
      items: [
        { title: 'Reduced Manual Effort', points: ['Automate repetitive tasks and eliminate the need for manual entry.'] },
        { title: 'Improved Accuracy', points: ['Minimise errors in order dispatching, inventory levels, and tracking updates.'] },
        { title: 'Better Marketplace Compliance', points: ['Stay aligned with policies from platforms like eBay and Amazon.'] },
        { title: 'Enhanced Customer Experience', points: ['Faster order fulfilment and accurate tracking keep your customers happy and informed.'] },
      ],
    },
  ],
}

/** As on rishvi.co.uk/linnworks/hyper-pos-for-linnworks/ */
export const hyperPos: AppPageData = {
  slug: 'hyper-pos-for-linnworks',
  name: 'Hyper POS for Linnworks',
  metaTitle: 'Hyper POS for Linnworks | Rishvi Ltd',
  metaDescription:
    'Connect your retail POS system with Linnworks using Hyper POS by Rishvi Ltd. Sync inventory, manage orders, and streamline fulfilment in real time.',
  kicker: 'Hyper POS for Linnworks',
  heading: 'Seamless Retail Integration with Linnworks via Hyper POS',
  intro: [
    'Hyper POS by Rishvi Ltd bridges your physical retail operations with Linnworks, enabling real-time inventory sync, live stock lookup, and instant order creation.',
    'This powerful integration is built to help retailers unify sales channels, reduce manual processes, and offer a seamless in-store experience backed by Linnworks automation.',
    'With live stock visibility and order management directly from your POS system, you can confidently manage both ecommerce and in-store transactions from a single source of truth.',
  ],
  sections: [
    {
      kind: 'cards',
      kicker: 'Key Functionalities',
      heading: 'Key Functionalities Powered by Hyper POS for Linnworks',
      items: [
        { title: 'Inventory Sync Every 15 Minutes', points: ['Automatically sync stock from Linnworks to your POS every 15 minutes to ensure accurate inventory at the counter.'] },
        { title: 'Pull Item Details on Schedule', points: ['Fetch product details (SKU, pricing, descriptions) from Linnworks to your POS system automatically every 15 minutes.'] },
        { title: 'Real-Time Order Creation', points: ['POS orders are instantly synced to Linnworks, providing real-time visibility and order tracking for your operations team.'] },
        { title: 'Live Stock Lookup at Checkout', points: ['Check actual stock levels in Linnworks instantly when scanning or adding items at POS during checkout.'] },
        { title: 'Assign Shipping Service from POS', points: ['Allocate shipping methods directly from the POS during order placement, streamlining fulfilment and delivery workflows.'] },
        { title: 'Update Collected Status & Process in Linnworks', points: ['Mark orders as collected in your POS, and sync that status back to Linnworks to initiate processing or dispatch.'] },
      ],
    },
    {
      kind: 'cards',
      kicker: 'Benefits',
      heading: 'Why Choose Hyper POS Integration by Rishvi Ltd?',
      illustrated: true,
      items: [
        { title: 'Retail Meets Automation', points: ['Merge the flexibility of retail checkout with Linnworks automation and backend order control.'] },
        { title: 'Live Bi-Directional Sync', points: ['Ensure consistency between POS stock levels, orders, and Linnworks system in real time.'] },
        { title: 'Simplified Retail Operations', points: ['Automate everything from stock updates to fulfilment instructions without the need for manual work.'] },
        { title: 'Perfect for Multi-Channel Sellers', points: ['Ideal for businesses operating both online and offline with the need to maintain unified inventory and order flow.'] },
      ],
    },
  ],
}

const note = (name: string, width: number, height: number, alt: string) =>
  picture(`convert-channel-notes-to-external-notes/${name}`, width, height, alt)

/** As on rishvi.co.uk/linnworks/convert-channel-notes-to-external-notes/ */
export const convertNotes: MacroPageData = {
  slug: 'convert-channel-notes-to-external-notes',
  name: 'Convert Channel Notes to External Notes',
  metaTitle: 'Linnworks Macro: Channel Notes to External Notes',
  metaDescription:
    'A Linnworks macro that turns internal channel notes into external notes, so everyone who needs them can read them.',
  layout: 'guide',
  code: 'Convert Channel Notes',
  heading: 'Convert Channel Notes to External Notes',
  intro: [
    'The “Convert Channel Notes to External Notes” is a macro that runs as an action of the Rules Engine. It is designed to modify order notes within the Linnworks platform, specifically targeting notes marked as internal. By iterating through specified orders and their associated notes, this macro identifies internal notes and updates them to be marked as external.',
  ],
  setup: [
    'Go to Apps > Application Store > Convert Channel Notes to External Notes > click Install and follow the on-screen instructions until the installation is complete.',
    'Configure the macro.',
    'Configure the rule in the Rules Engine screen.',
  ],
  featuresLead: 'Comprehensive functionality designed for efficiency and ease of use',
  features: [
    {
      title: 'Note Modification',
      points: [
        'Retrieves order notes for each specified order.',
        'Identifies internal notes within the retrieved set of notes.',
      ],
    },
    { title: 'Internal Note Detection', points: ['Determines if any of the retrieved notes are marked as internal.'] },
    { title: 'Note Update', points: ['Updates internal notes to be marked as external, ensuring broader accessibility and transparency.'] },
  ],
  configureLead: 'Once the Add Convert Channel Notes to External Notes app is installed:',
  steps: [
    {
      title: 'Go to Apps > Macro Configuration and click + Add new configuration.',
      image: note('step-1', 1600, 572, 'Convert-Channel-step1'),
    },
    {
      title: 'Select the External Notes macro and click Create Configuration.',
      image: note('step-2', 1200, 446, 'Convert-Channel-step2'),
    },
    {
      title: 'In the Macro Configuration screen, specify the below details and click Save:',
      image: note('step-3', 1120, 745, 'Convert-Channel-step3'),
    },
    {
      title: 'Make sure to enable the macro to continue with the Rules Engine configuration.',
      image: note('step-4', 1600, 82, 'Convert-Channel-step4'),
    },
  ],
  usage: [
    { title: 'Parameters', points: ['OrderIds: Array of order IDs to process.'] },
    { title: 'Execution', points: ['Call the macro with the desired order IDs to initiate the note modification process.'] },
    {
      title: 'Outcome',
      points: [
        'The macro iterates through each specified order and its associated notes.',
        'If internal notes are found, they are updated to be marked as external, enhancing visibility and accessibility for external stakeholders.',
      ],
    },
  ],
}

/** As on rishvi.co.uk/linnworks/volumetric-package/ */
export const volumetricPackage: MacroPageData = {
  layout: 'feature',
  slug: 'volumetric-package',
  name: 'Volumetric Package Automation',
  metaTitle: 'Volumetric Package Automation for Linnworks | Rishvi Ltd',
  metaDescription:
    'Ensure courier-compliant packaging with Volumetric Package Automation. Auto-verify size limits and assign courier-specific identifiers in Linnworks with ease.',
  heading: 'Automate Volumetric Package Checks and Courier Identifier Assignment in Linnworks',
  intro: [
    'Rishvi Ltd’s Volumetric Package Automation (RIS-RM-1037) helps ensure all your shipments meet courier-specific volumetric size limits and are assigned correct identifiers based on the courier in use.',
    'This automation eliminates manual errors, enhances package traceability, and supports compliance with shipping partners’ size policies, directly within Linnworks.',
  ],
  featuresHeading: 'Key Functionalities of Volumetric Package Automation',
  features: [
    {
      title: 'Measure Package Dimensions',
      points: ['Automatically calculates the dimensions of each package based on entered values: length, width, and height.'],
    },
    {
      title: 'Smart Side Selection & Calculation',
      points: ['Identifies the two shortest sides, applies courier-specific formulas to verify size limits'],
    },
    {
      title: 'Courier-Based Identifier Assignment',
      points: ['Assigns unique identifiers to each package depending on the courier selected, ensuring compatibility with routing and sorting systems.'],
    },
    {
      title: 'Size and Identifier Validation',
      points: ['Final checks ensure both dimensional compliance and identifier mapping before order is marked ready for dispatch.'],
    },
  ],
  benefitsHeading: 'Why Use Volumetric Automation by Rishvi Ltd?',
  benefits: [
    { title: 'Automation of a Manual Task', points: ['No need to manually check size limits or assign routing tags, let the macro do it instantly.'] },
    {
      title: 'Courier-Specific Logic Built-In',
      points: ['Each courier’s volumetric rule is handled automatically, ensuring accurate compliance with DHL, DPD, Royal Mail, etc.'],
    },
    { title: 'Faster Despatch and Fewer Errors', points: ['Avoid rejected parcels due to wrong dimensions or missing identifiers.'] },
    {
      title: 'Easier Workflow for Warehouse Teams',
      points: ['Warehouse teams can quickly verify whether a package passes or needs adjustment, no guesswork required.'],
    },
  ],
}
