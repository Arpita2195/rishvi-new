import { routes, type RoutePath } from '@/shared/config/routes'
import type { AppPageData } from '../linnworks.types'

/** The words of the Channel Integrations page, as on rishvi.co.uk/linnworks/channel-integrations/ */
export const channelHub = {
  "meta": {
    "title": "Linnworks Channel Integrations | Rishvi Ltd",
    "description": "Connect your sales channels to Linnworks with Rishvi Ltd's channel integrations for better efficiency and one unified view of your business."
  },
  "intro": {
    "kicker": "Channel Integrations",
    "heading": "Customizing Channel Integrations with Linnworks: Enhancing Multichannel Selling",
    "paragraphs": [
      "Linnworks, renowned for its robust customization capabilities, extends its prowess to channel integrations, offering businesses unparalleled flexibility and control over their multichannel selling strategies. Let’s explore how Linnworks enables customizations tailored to the unique needs of each channel integration."
    ],
    "images": [
      {
        "src": "/linnworks/channel-integrations/index/photo-1.webp",
        "width": 1200,
        "height": 801,
        "alt": "Developer laptop open on a desk"
      }
    ]
  },
  "apps": {
    "kicker": "Our App",
    "heading": "Build Audience and Grow Your Business",
    "lead": "Offering tailored solutions to meet your unique needs with our channel integration."
  },
  "about": {
    "paragraphs": [
      "Linnworks allows businesses to create custom workflows for each channel integration, accommodating specific requirements and optimizing processes. Whether it’s automating order processing, synchronizing inventory updates, or managing product listings, Linnworks empowers users to design workflows that align with their business objectives and operational preferences.",
      "Partner with Rishvi Ltd today to unlock new opportunities, streamline operations, and drive growth in the competitive e-commerce landscape."
    ],
    "image": {
      "src": "/linnworks/channel-integrations/index/channel-data.webp",
      "width": 1200,
      "height": 636,
      "alt": "Channel data on a computer screen"
    }
  },
  "faq": {
    "kicker": "FAQ’s",
    "heading": "Frequently Asked Questions"
  },
  "questions": [
    {
      "title": "1. What is channel integration?",
      "text": "Channel integration refers to the process of connecting different communication channels (like email, social media, chat, etc.) with a central system or platform to ensure seamless communication and data flow between them."
    },
    {
      "title": "2. Why should I integrate channels with my platform?",
      "text": "Integrating channels allows you to centralize communications, improve customer service, streamline operations, and gain better insights from aggregated data across all your channels."
    },
    {
      "title": "3. Which channels can be integrated?",
      "text": "Common channels include social media platforms (e.g., Facebook, Twitter, Instagram), email systems, messaging apps (e.g., WhatsApp, Slack), and live chat tools. Specific integrations may vary based on the platform you’re using."
    },
    {
      "title": "4. How do I integrate a new channel?",
      "text": "Integration typically involves accessing your platform’s settings, selecting the channel you want to integrate, and following the setup instructions. This often includes providing API keys or login credentials for the channel you want to connect."
    },
    {
      "title": "5. What are API keys, and why are they needed?",
      "text": "API keys are unique identifiers used to authenticate and authorize requests between systems. They are needed to securely connect your platform with external channels, ensuring that data flows only between trusted sources."
    }
  ],
  "strengths": [
    {
      "title": "Efficiency Through Integration",
      "text": "Our expertise lies in seamlessly integrating shipping carriers into Linnworks, enabling users to generate shipping labels directly from the Linnworks interface without manual intervention. With our custom solutions, users can automate the entire shipping process, from label creation to tracking details update, streamlining operations and saving valuable time."
    },
    {
      "title": "Tailored Solutions for Automation",
      "text": "We understand that every business has unique shipping requirements. That’s why we work closely with our clients to develop customized shipping integrations that align with their specific needs and workflows. Our solutions are designed to seamlessly connect Linnworks with the user’s preferred shipping carrier, ensuring a smooth and efficient shipping experience."
    },
    {
      "title": "Empowering Linnworks Users",
      "text": "Our goal is to empower Linnworks users to optimize their shipping processes and drive efficiency. By leveraging our shipping integrations, businesses can reduce manual errors, improve order fulfillment speed, and enhance customer satisfaction. With our proven track record and commitment to delivering high-quality solutions, we’re dedicated to helping Linnworks users connect their shipping carriers seamlessly."
    }
  ]
}

export const channelCards: { name: string; text: string; href: RoutePath }[] = [
  { name: "Bandcamp", text: "Bandcamp is a platform that allows artists to sell music and merchandise directly to fans, offering flexible pricing and supporting independent musicians worldwide.", href: routes.bandcampChannelIntegration },
  { name: "Ecwid Channel Integration", text: "The Ecwid Channel Integration enables seamless syncing of orders, inventory, and product listings between Ecwid and Linnworks for efficient multichannel management.", href: routes.ecwidChannelIntegration },
  { name: "Shopware Channel Integration", text: "This project enables seamless integration between a Shopware and Linnworks, allowing centralized order, inventory, and product management across multiple channels.", href: routes.shopwareChannelIntegration },
]

/** The pages under Channel Integrations, as on rishvi.co.uk */
export const channelPages: AppPageData[] = [
  {
    "slug": "bandcamp-channel-integration",
    "name": "Bandcamp Channel Integration",
    "metaTitle": "Bandcamp Channel Integration | Rishvi Ltd E-Commerce Solutions",
    "metaDescription": "Integrate your Bandcamp channel seamlessly with Rishvi Ltd's solutions.",
    "kicker": "Start using the Bandcamp",
    "heading": "Streamline Your Bandcamp Operations with Rishvi Ltd’s Linnworks Integration",
    "intro": [
      "Simplify your e-commerce workflow with Rishvi Ltd’s Bandcamp Channel Integration on Linnworks. From one central platform, seamlessly manage orders, pricing, inventory, and shipping. With features like real-time inventory updates, location and payment mapping, automated order downloads and dispatches, and easy price adjustments, this integration keeps your Bandcamp store running smoothly and efficiently.",
      "Empower your business with Rishvi Ltd’s expertise as a Linnworks Certified Partner, keeping everything in sync so you can focus on growth."
    ],
    "images": [
      {
        "src": "/linnworks/channel-integrations/bandcamp-channel-integration/photo-1.webp",
        "width": 1200,
        "height": 728,
        "alt": "Browsing vinyl records for a music store"
      },
      {
        "src": "/linnworks/channel-integrations/bandcamp-channel-integration/photo-2.webp",
        "width": 1200,
        "height": 675,
        "alt": "Contactless payment with a smartphone on a card reader"
      }
    ],
    "sections": [
      {
        "kind": "steps",
        "kicker": "Our App",
        "heading": "Configure The Bandcamp",
        "steps": [
          {
            "title": "On linnworks go to settings",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/bandcamp-channel-integration/step-1.webp",
                  "width": 1253,
                  "height": 592,
                  "alt": "Bandcamp 01"
                }
              }
            ]
          },
          {
            "title": "Then click on channel Integration",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/bandcamp-channel-integration/step-2.webp",
                  "width": 1253,
                  "height": 588,
                  "alt": "Step 2: Then click on channel Integration"
                }
              }
            ]
          },
          {
            "title": "Tap on Add New",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/bandcamp-channel-integration/step-3.webp",
                  "width": 1253,
                  "height": 586,
                  "alt": "Bandcamp 03"
                }
              }
            ]
          },
          {
            "title": "Search for Bandcamp channel here > click on Install Application",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/bandcamp-channel-integration/step-4.webp",
                  "width": 1507,
                  "height": 781,
                  "alt": "Bandcamp 04"
                }
              }
            ]
          },
          {
            "title": "Here Provide a New Name > Click on Next",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/bandcamp-channel-integration/step-5.webp",
                  "width": 1276,
                  "height": 747,
                  "alt": "Bandcamp 05"
                }
              }
            ]
          },
          {
            "title": "Accept the Terms and conditions > click on Next",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/bandcamp-channel-integration/step-6.webp",
                  "width": 1273,
                  "height": 754,
                  "alt": "Bandcamp 06"
                }
              }
            ]
          },
          {
            "title": "Here Provide API KEY and API Secret Key and Check on Is Oauth > click on Next",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/bandcamp-channel-integration/step-7.webp",
                  "width": 1299,
                  "height": 754,
                  "alt": "Bandcamp 07"
                }
              }
            ]
          },
          {
            "title": "Here Check Price Includes Tax > Click on Next",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/bandcamp-channel-integration/step-8.webp",
                  "width": 1276,
                  "height": 748,
                  "alt": "Bandcamp 08"
                }
              }
            ]
          },
          {
            "title": "And Finally tap on Finish",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/bandcamp-channel-integration/step-9.webp",
                  "width": 1273,
                  "height": 748,
                  "alt": "Bandcamp 09"
                }
              }
            ]
          },
          {
            "title": "Here you can see new channel integration has been added",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/bandcamp-channel-integration/step-10.webp",
                  "width": 1253,
                  "height": 585,
                  "alt": "Bandcamp 10"
                }
              }
            ]
          },
          {
            "title": "Enable it from here",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/bandcamp-channel-integration/step-11.webp",
                  "width": 1253,
                  "height": 586,
                  "alt": "Bandcamp 11"
                }
              }
            ]
          },
          {
            "title": "From here, you can edit your channel integration anytime",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/bandcamp-channel-integration/step-12.webp",
                  "width": 1253,
                  "height": 581,
                  "alt": "Bandcamp 12"
                }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "slug": "ecwid-channel-integration",
    "name": "Ecwid Channel Integration",
    "metaTitle": "Ecwid Channel Integration with Linnworks | Rishvi Ltd",
    "metaDescription": "Streamline your e-commerce operations with Rishvi Ltd's Ecwid Channel Integration on Linnworks.",
    "kicker": "Start using the Ecwid",
    "heading": "Streamline Your Ecwid Operations with Rishvi Ltd’s Linnworks Integration",
    "intro": [
      "Simplify your e-commerce workflow with Rishvi Ltd’s Ecwid Channel Integration on Linnworks. From one central platform, seamlessly manage orders, pricing, inventory, and shipping. With features like real-time inventory updates, location and payment mapping, automated order downloads and dispatches, and easy price adjustments, this integration keeps your Ecwid store running smoothly and efficiently.",
      "Empower your business with Rishvi Ltd’s expertise as a Linnworks Certified Partner, keeping everything in sync so you can focus on growth."
    ],
    "images": [
      {
        "src": "/linnworks/channel-integrations/ecwid-channel-integration/photo-1.webp",
        "width": 1200,
        "height": 766,
        "alt": "Team walking through a busy warehouse aisle"
      },
      {
        "src": "/linnworks/channel-integrations/ecwid-channel-integration/photo-2.webp",
        "width": 1200,
        "height": 675,
        "alt": "Contactless payment with a smartphone on a card reader"
      }
    ],
    "sections": [
      {
        "kind": "steps",
        "kicker": "Our App",
        "heading": "Configure The Ecwid",
        "steps": [
          {
            "title": "On linnworks go to settings",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/ecwid-channel-integration/step-1.webp",
                  "width": 1253,
                  "height": 592,
                  "alt": "ECWID 01"
                }
              }
            ]
          },
          {
            "title": "then click on channel Integration",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/ecwid-channel-integration/step-2.webp",
                  "width": 1253,
                  "height": 588,
                  "alt": "ECWID 02"
                }
              }
            ]
          },
          {
            "title": "Tap on Add New",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/ecwid-channel-integration/step-3.webp",
                  "width": 1253,
                  "height": 586,
                  "alt": "ECWID 03"
                }
              }
            ]
          },
          {
            "title": "Search for Bandcamp channel here > click on Install Application",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/ecwid-channel-integration/step-4.webp",
                  "width": 1516,
                  "height": 778,
                  "alt": "ECWID 04"
                }
              }
            ]
          },
          {
            "title": "Here Provide a New Name > Click on Next",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/ecwid-channel-integration/step-5.webp",
                  "width": 1253,
                  "height": 707,
                  "alt": "Step 5: Here Provide a New Name > Click on Next"
                }
              }
            ]
          },
          {
            "title": "Accept the Terms and conditions > click on Next",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/ecwid-channel-integration/step-6.webp",
                  "width": 1253,
                  "height": 707,
                  "alt": "Step 6: Accept the Terms and conditions > click on Next"
                }
              }
            ]
          },
          {
            "title": "Here Provide Store ID , Auth Token and Currency and Check on Is Oauth > click on Next",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/ecwid-channel-integration/step-7.webp",
                  "width": 1253,
                  "height": 705,
                  "alt": "Step 7: Here Provide Store ID , Auth Token and Currency and Check on Is Oauth > click on Next"
                }
              }
            ]
          },
          {
            "title": "Here Check Price Includes Tax and also click on Is Cancel Order > Click on Next",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/ecwid-channel-integration/step-8.webp",
                  "width": 1253,
                  "height": 703,
                  "alt": "ECWID 08"
                }
              }
            ]
          },
          {
            "title": "And Finally tap on Finish",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/ecwid-channel-integration/step-9.webp",
                  "width": 1253,
                  "height": 696,
                  "alt": "ECWID 09"
                }
              }
            ]
          },
          {
            "title": "Here you can see new channel integration has been added",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/ecwid-channel-integration/step-10.webp",
                  "width": 1253,
                  "height": 593,
                  "alt": "Step 10: Here you can see new channel integration has been added"
                }
              }
            ]
          },
          {
            "title": "Enable it from here",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/ecwid-channel-integration/step-11.webp",
                  "width": 1253,
                  "height": 599,
                  "alt": "Step 11: Enable it from here"
                }
              }
            ]
          },
          {
            "title": "From here, you can edit your channel integration anytime",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/ecwid-channel-integration/step-12.webp",
                  "width": 1253,
                  "height": 592,
                  "alt": "ECWID 12"
                }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "slug": "shopware-channel-integration",
    "name": "Shopware Channel Integration",
    "metaTitle": "Shopware Channel Integration for Linnworks | Rishvi",
    "metaDescription": "Connect Shopware to Linnworks with a custom channel integration from Rishvi: sync orders, stock, prices and tracking automatically between both systems.",
    "kicker": "Shopware Channel Integration",
    "heading": "Shopware Channel Integration for Linnworks",
    "intro": [
      "This project enables seamless integration between a Shopware and Linnworks, allowing centralized order, inventory, and product management across multiple channels. Designed using official Linnworks channel integration guidelines, the solution bridges your Shopware storefront with Linnworks automation and stock control capabilities."
    ],
    "images": [
      {
        "src": "/linnworks/channel-integrations/shopware-channel-integration/photo-1.webp",
        "width": 1200,
        "height": 800,
        "alt": "Managing an online store on a laptop"
      }
    ],
    "sections": [
      {
        "kind": "cards",
        "kicker": "How It Works",
        "heading": "Key Features",
        "items": [
          {
            "title": "Inventory Updates",
            "points": [
              "Automatically sync stock level changes from Linnworks to Shopware, ensuring your listings remain accurate."
            ]
          },
          {
            "title": "Order Download",
            "points": [
              "Automatically import orders from Shopware into Linnworks. The paid/unpaid status is determined by the Paid Status List in your channel settings."
            ]
          },
          {
            "title": "Channel Tax",
            "points": [
              "Tax details and settings on orders in Linnworks are supplied directly from Shopware during the order download process."
            ]
          },
          {
            "title": "Inventory Mapping",
            "points": [
              "Link your Shopware listings with Linnworks inventory items to enable stock and price synchronisation."
            ]
          },
          {
            "title": "Location Mapping",
            "points": [
              "Download orders to specific Linnworks locations and send inventory updates from chosen locations."
            ]
          },
          {
            "title": "Order Dispatch",
            "points": [
              "Mark orders as shipped from within Linnworks, complete with tracking numbers and shippig service names, syncing directly with Shopware."
            ]
          },
          {
            "title": "Payment Mapping",
            "points": [
              "Map Shopware payment methods to Linnworks payment options, ensuring accurate payment method details in your orders."
            ]
          },
          {
            "title": "Price Change",
            "points": [
              "Update product prices on your Shopware listings directly through Linnworks."
            ]
          }
        ]
      },
      {
        "kind": "steps",
        "kicker": "Our App",
        "heading": "Linnworks: Installation & Initial Setup",
        "steps": [
          {
            "title": "In Linnworks, search for “Shopware v6” in the Apps/Integrations section.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/shopware-channel-integration/step-1.webp",
                  "width": 1600,
                  "height": 229,
                  "alt": "Step 1: In Linnworks, search for “Shopware v6” in the Apps/Integrations section."
                }
              }
            ]
          },
          {
            "title": "Click Install",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/shopware-channel-integration/step-2.webp",
                  "width": 1600,
                  "height": 372,
                  "alt": "Step 2: Click Install"
                }
              }
            ]
          },
          {
            "title": "Enter an Account Name (e.g., “Shopware, Main Store”) to identify the channel",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/shopware-channel-integration/step-3.webp",
                  "width": 1600,
                  "height": 662,
                  "alt": "Step 3: Enter an Account Name (e.g., “Shopware, Main Store”) to identify the channel"
                }
              }
            ]
          },
          {
            "title": "Review the on-screen information and permissions, then proceed",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/shopware-channel-integration/step-4.webp",
                  "width": 1600,
                  "height": 1638,
                  "alt": "Step 4: Review the on-screen information and permissions, then proceed"
                }
              }
            ]
          },
          {
            "title": "Enter the API credentials provided by Shopware or Rishvi Ltd (e.g., Client ID, Client Secret, Base URL).",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/shopware-channel-integration/step-5.webp",
                  "width": 1600,
                  "height": 1635,
                  "alt": "Step 5: Enter the API credentials provided by Shopware or Rishvi Ltd (e.g., Client ID, Client Secret, Base URL)."
                }
              }
            ]
          },
          {
            "title": "Configure options according to your requirements (order download rules, stock update settings, price sync, tax handling, locations, etc.).",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/shopware-channel-integration/step-6.webp",
                  "width": 1600,
                  "height": 1638,
                  "alt": "Step 6: Configure options according to your requirements (order download rules, stock update settings, price sync, tax handling, locations, etc.)."
                }
              }
            ]
          },
          {
            "title": "Click Enable to activate the integration.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/shopware-channel-integration/step-7.webp",
                  "width": 1600,
                  "height": 314,
                  "alt": "Step 7: Click Enable to activate the integration."
                }
              }
            ]
          },
          {
            "title": "Go to Channel Mapping:",
            "blocks": [
              {
                "text": "Inventory Mapping: Link existing SKUs to Shopware listings, or create new SKUs in Linnworks."
              },
              {
                "text": "(Optional but recommended) Location/Payment/Shipping Mapping: Map your chosen locations and methods for accurate syncing."
              },
              {
                "image": {
                  "src": "/linnworks/channel-integrations/shopware-channel-integration/step-8.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Step 8: Go to Channel Mapping:"
                }
              }
            ]
          },
          {
            "title": "Create a test order in Shopware. Allow approximately 15 minutes for the order to appear in Linnworks.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/shopware-channel-integration/step-9.webp",
                  "width": 869,
                  "height": 938,
                  "alt": "Step 9: Create a test order in Shopware. Allow approximately 15 minutes for the order to appear in Linnworks."
                }
              }
            ]
          },
          {
            "title": "Verify the import and data: check order status, taxes, shipping and payment details, and confirm stock behaviour.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/channel-integrations/shopware-channel-integration/step-10.webp",
                  "width": 1367,
                  "height": 82,
                  "alt": "Step 10: Verify the import and data: check order status, taxes, shipping and payment details, and confirm stock behaviour."
                }
              }
            ]
          }
        ],
        "installUrl": "https://apps.linnworks.net/Authorization/Authorize/95d61ec0-ab28-4635-ad7c-59feac5315ed"
      }
    ]
  },
  {
    "slug": "webflow-integration",
    "name": "Webflow Channel Integration",
    "metaTitle": "Linnworks Webflow Integration | Seamless Webflow + Linnworks Sync",
    "metaDescription": "Webflow Integration with Linnworks effortlessly. Automate product sync, order flow, inventory & more - powered by Rishvi’s Linnworks-Webflow integration expertise.",
    "kicker": "Webflow Integration",
    "heading": "Webflow Channel Integration for Linnworks",
    "intro": [
      "This project enables seamless integration between a Webflow eCommerce store and Linnworks, allowing centralized order, inventory, and product management across multiple channels. Designed using official Linnworks integration guidelines, the solution bridges your Webflow storefront with Linnworks automation and stock control capabilities."
    ],
    "images": [
      {
        "src": "/linnworks/channel-integrations/webflow-integration/photo-1.webp",
        "width": 1200,
        "height": 800,
        "alt": "Managing an online store on a laptop"
      }
    ],
    "sections": [
      {
        "kind": "cards",
        "kicker": "How It Works",
        "heading": "Key Features",
        "items": [
          {
            "title": "Product Sync",
            "points": [
              "Products created or updated in Linnworks are automatically pushed to Webflow, keeping your online store updated with the latest product data."
            ]
          },
          {
            "title": "Inventory Sync",
            "points": [
              "Stock levels in Linnworks are treated as the source of truth. Any stock changes are pushed to Webflow in near real-time or on a schedule."
            ]
          },
          {
            "title": "Order Sync",
            "points": [
              "Orders placed in Webflow are automatically imported into Linnworks for processing and fulfillment."
            ]
          },
          {
            "title": "SKU Mapping",
            "points": [
              "If SKUs don’t match, orders won’t fail. Instead, unmatched SKUs are placed in a mapping queue, where you can link or create products in Linnworks."
            ]
          },
          {
            "title": "Error Handling & Alerts",
            "points": [
              "Failed syncs are logged, and you’ll receive alerts for issues like missing SKUs or invalid product data."
            ]
          },
          {
            "title": "Security & Compliance",
            "points": [
              "All API communication is encrypted, and customer order data is handled securely."
            ]
          },
          {
            "title": "Future Enhancements",
            "points": [
              "Bi-directional product updates",
              "Multi-location stock sync",
              "Enhanced dashboard with sync history",
              "Order status sync from Linnworks to Webflow"
            ]
          },
          {
            "title": "Limitations",
            "points": [
              "Webflow API request limits (60/minute)",
              "Webflow collection size limit (10,000 products)",
              "Variants/bundles may need custom setup",
              "Multi-location inventory not supported yet"
            ]
          },
          {
            "title": "Prerequisites",
            "points": [
              "Active Linnworks account with API access",
              "A Webflow site with eCommerce enabled",
              "API credentials for both platforms",
              "Product SKUs added in both Linnworks and Webflow"
            ],
            "lead": "To use this integration, you will need:",
            "after": "(SKUs are recommended to match, but mismatches are handled via SKU Mapping.)"
          }
        ]
      },
      {
        "kind": "steps",
        "kicker": "Our App",
        "heading": "Linnworks: Installation & Initial Setup",
        "steps": [
          {
            "title": "Open Channel Integrations",
            "blocks": [
              {
                "text": "Go to your Linnworks dashboard and click on “Channel Integration” in the left-hand menu."
              },
              {
                "image": {
                  "src": "/linnworks/channel-integrations/webflow-integration/step-1.webp",
                  "width": 1600,
                  "height": 966,
                  "alt": "Step 1: Open Channel Integrations"
                }
              }
            ]
          },
          {
            "title": "Add New Integration",
            "blocks": [
              {
                "text": "Click the “+ Add New” button. In the search bar, type “Webflow Integration” and select it from the list."
              },
              {
                "image": {
                  "src": "/linnworks/channel-integrations/webflow-integration/step-2.webp",
                  "width": 1600,
                  "height": 1181,
                  "alt": "Step 2: Add New Integration"
                }
              },
              {
                "text": "Click on the “Install Application” button to begin the setup."
              }
            ]
          },
          {
            "title": "Enter a Name for Your Webflow Account",
            "blocks": [
              {
                "text": "Type a name that helps you identify this Webflow store (e.g., “Main Website” or “Webflow US Store”), then click Next."
              },
              {
                "image": {
                  "src": "/linnworks/channel-integrations/webflow-integration/step-3.webp",
                  "width": 1600,
                  "height": 1381,
                  "alt": "Step 3: Enter a Name for Your Webflow Account"
                }
              }
            ]
          },
          {
            "title": "Read and Accept the Terms",
            "blocks": [
              {
                "text": "You’ll see a disclaimer and terms & conditions. Read through it, then check the box to agree and click Next."
              },
              {
                "image": {
                  "src": "/linnworks/channel-integrations/webflow-integration/step-4.webp",
                  "width": 1600,
                  "height": 1379,
                  "alt": "Step 4: Read and Accept the Terms"
                }
              }
            ]
          },
          {
            "title": "Enter Webflow Account Details",
            "blocks": [
              {
                "text": "Fill in the following information from your Webflow account:"
              },
              {
                "list": [
                  "Auth Token, Used to connect your Webflow store securely",
                  "Site ID, The unique ID of your Webflow project",
                  "Is OAuth, Check this box if you’re using OAuth authentication"
                ]
              },
              {
                "text": "Click Next once done."
              },
              {
                "image": {
                  "src": "/linnworks/channel-integrations/webflow-integration/step-5.webp",
                  "width": 1600,
                  "height": 1382,
                  "alt": "Step 5: Enter Webflow Account Details"
                }
              }
            ]
          },
          {
            "title": "Choose Integration Options",
            "blocks": [
              {
                "text": "You’ll now be asked to select some preferences based on how you want the sync to work. Choose the options that match your needs."
              },
              {
                "image": {
                  "src": "/linnworks/channel-integrations/webflow-integration/step-6.webp",
                  "width": 1600,
                  "height": 1387,
                  "alt": "Step 6: Choose Integration Options"
                }
              }
            ]
          },
          {
            "title": "Setup Complete",
            "blocks": [
              {
                "text": "That’s it! Your Webflow store is now connected to Linnworks. You can start syncing orders and managing inventory."
              },
              {
                "image": {
                  "src": "/linnworks/channel-integrations/webflow-integration/step-7.webp",
                  "width": 1600,
                  "height": 1379,
                  "alt": "Step 7: Setup Complete"
                }
              }
            ]
          }
        ],
        "installUrl": "https://apps.linnworks.net/Authorization/Authorize/fd45a3ad-3192-44c6-b470-0f456dbaf5b5"
      }
    ]
  }
]
