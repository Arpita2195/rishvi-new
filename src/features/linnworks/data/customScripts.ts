import { routes, type RoutePath } from '@/shared/config/routes'

/** The words of the Custom Scripts page, as on rishvi.co.uk/linnworks/custom-scripts/ */
export const customScripts = {
  "intro": {
    "kicker": "Custom Scripts",
    "heading": "Harnessing Data Insights with Custom Scripts by Rishvi Ltd",
    "paragraphs": [
      "At Rishvi Ltd, our certified Linnworks customization expertise spans over a decade, during which we’ve developed over 850 custom scripts / Query Data tailored to empower Linnworks users with actionable insights.",
      "Whether you’re looking to automate order processing, streamline inventory management, or enhance reporting capabilities, Rishvi Ltd is your trusted partner for macro automation solutions. With our proven track record and commitment to delivering high-quality solutions, we’re dedicated to helping you unlock the full potential of automation within Linnworks and achieve your business objectives with ease."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/index/photo-1.webp",
        "width": 1200,
        "height": 600,
        "alt": "Laptop showing script code beside a coffee mug"
      },
      {
        "src": "/linnworks/custom-scripts/index/photo-2.webp",
        "width": 1200,
        "height": 900,
        "alt": "Lines of code on a screen"
      }
    ]
  },
  "apps": {
    "kicker": "Our App",
    "heading": "Build Audience and Grow Your Business",
    "lead": "Offering tailored solutions to meet your unique needs with our Custom Scripts."
  },
  "about": {
    "kicker": "Custom Scripts",
    "heading": "Tailored automation with custom scripts",
    "text": "Rishvi Ltd specializes in custom SQL scripts for Linnworks, extracting vital data for sales, inventory, and orders. Our scripts are finely tuned to deliver actionable insights, aiding strategic decision-making. Collaborating closely with clients, we tailor solutions for precise reporting needs. Trust our expertise to unlock your Linnworks data’s full potential, driving growth in the e-commerce landscape. Partner with Rishvi Ltd for high-quality, impactful solutions that fuel success.",
    "image": {
      "src": "/linnworks/custom-scripts/index/tailored.webp",
      "width": 900,
      "height": 609,
      "alt": "Custom script code on a computer screen"
    }
  },
  "faq": {
    "kicker": "FAQ’s",
    "heading": "Frequently Asked Questions"
  },
  "questions": [
    {
      "title": "1. What types of custom scripts can Rishvi Ltd develop for Linnworks users?",
      "text": "We can develop a wide range of custom scripts tailored to your specific needs, including SQL scripts for generating custom reports"
    },
    {
      "title": "2. Can Rishvi Ltd assist with troubleshooting and debugging custom scripts?",
      "text": "Yes, we offer troubleshooting and debugging services to help identify and resolve any issues with custom scripts. Our team of experts has extensive experience in script development and debugging, ensuring smooth operation and optimal performance."
    },
    {
      "title": "3. How long does it typically take to develop a custom script with Rishvi Ltd?",
      "text": "The development timeline for a custom script depends on factors such as complexity, scope, and requirements. We work closely with our clients to establish clear timelines and milestones, ensuring timely delivery while maintaining the highest quality standards."
    },
    {
      "title": "4. Are custom scripts developed by Rishvi Ltd scalable for future growth and changes?",
      "text": "Yes, we design our custom scripts with scalability in mind, allowing them to adapt to your business’s evolving needs and growth. Whether you’re expanding your operations, adding new features, or integrating with additional systems, our custom scripts can scale to accommodate your requirements"
    }
  ],
  "strengths": [
    {
      "title": "Streamlining Operations with Macros",
      "text": "Empowering efficiency and productivity through automated macros tailored for Linnworks"
    },
    {
      "title": "Tailored Solutions for Automation",
      "text": "Tailoring custom automation solutions in Linnworks to meet clients’ unique needs and drive tangible business outcomes"
    },
    {
      "title": "Driving Efficiency and Productivity",
      "text": "Enhance operational efficiency and growth by leveraging macro-driven automation, reducing errors, and focusing on strategic development"
    }
  ],
  "meta": {
    "title": "Custom Scripts | Tailored Script Solutions by Rishvi Ltd",
    "description": "Rishvi Ltd specializes in developing custom scripts tailored to your unique business needs."
  }
}

export const scriptCards: { name: string; text: string; href: RoutePath }[] = [
  { name: "Order Invoice Printing History", text: "Track and review order invoice printing history for accurate records and auditing", href: routes.orderInvoicePrintingHistory },
  { name: "Sales By Sub Source Channels", text: "Track sales performance by sub-source channels for detailed insights", href: routes.salesBySubSourceChannels },
  { name: "Channel Inventory Report by Location", text: "Generate inventory reports by location for accurate management", href: routes.channelInventoryReportByLocation },
  { name: "Multi-Channel Price Comparison Description", text: "Compare prices across multiple channels for optimized pricing strategies and competitiveness", href: routes.multiChannelPriceComparisonDescription },
  { name: "Stock Item Dimensions and Packaging", text: "Manage stock item dimensions and packaging details for efficient inventory handling", href: routes.stockItemDimensionsAndPackaging },
  { name: "Ebay Orders with Item Details", text: "View eBay orders with comprehensive item details for accurate processing", href: routes.ebayOrdersWithItemDetails },
  { name: "Product Commodity Codes", text: "Assign and manage product commodity codes for streamlined classification and compliance", href: routes.productCommodityCodes },
  { name: "Active FBA Inventory Analysis", text: "Analyze active FBA inventory for optimal stock levels and fulfillment efficiency", href: routes.activeFbaInventoryAnalysis },
  { name: "Sales Analysis of Processed Orders", text: "Analyze sales data from processed orders to identify trends and improve strategies", href: routes.salesAnalysisOfProcessedOrders },
  { name: "Channel Inventory Aggregation by Source and Subsources", text: "Aggregate channel inventory by source and subsources for comprehensive stock management", href: routes.channelInventoryAggregationBySourceAndSubsources },
  { name: "Ebay Channel Linking Report", text: "Generate reports to link and manage eBay channel integrations effectively", href: routes.ebayChannelLinkingReport },
  { name: "Channel Linking Report", text: "Generate reports to track and manage all channel linkages efficiently", href: routes.channelLinkingReport },
  { name: "SKU Details: Size, Colour, and Quantity", text: "View SKU details including size, color, and quantity for precise inventory management", href: routes.skuDetailsSizeColourAndQuantity },
  { name: "FBA Shipment Task Details", text: "Track and manage FBA shipment task details for efficient fulfillment and logistics", href: routes.fbaShipmentTaskDetails },
  { name: "Inventory Sales Analysis by Category", text: "Analyze inventory sales by category to identify trends and optimize stock levels", href: routes.inventorySalesAnalysisByCategory },
  { name: "SKUs with Invalid Bin Rack in Aisle", text: "Identify SKUs with invalid bin rack placements in aisles for accurate inventory management", href: routes.skusWithInvalidBinRackInAisle },
  { name: "Retrieve Linked SKUs and Replace", text: "Retrieve and replace linked SKUs to ensure accurate inventory and product data", href: routes.retrieveLinkedSkusAndReplace },
  { name: "Retrieve Linked Channel SKUs", text: "Retrieve linked channel SKUs to ensure accurate product synchronization and management", href: routes.retrieveLinkedChannelSkus },
]
