import { routes, type RoutePath } from '@/shared/config/routes'
import type { AppPageData } from '../linnworks.types'

/** The words of the Shipping Integration page, as on rishvi.co.uk/linnworks/shipping-integrations/ */
export const shippingHub = {
  "meta": {
    "title": "Linnworks Shipping Integrations | Rishvi Ltd",
    "description": "Rishvi Ltd provides seamless shipping integrations to connect your shipping systems with various platforms."
  },
  "intro": {
    "kicker": "Shipping Integration",
    "heading": "Seamless Shipping Integrations by Rishvi Ltd: Over 13 Years of Expertise",
    "paragraphs": [
      "Shipping integration allows Linnworks to connect directly to a shippingservice provider to exchange shipment data with the courier This enables printing shipping labels and submitting consignment data to the courier via Linnworks. Below is a list of shipping integrations available in Linnworks. Each provider has its specifics, and the available features may differ by integration."
    ],
    "images": [
      {
        "src": "/linnworks/shipping-integrations/index/photo-1.webp",
        "width": 1200,
        "height": 713,
        "alt": "Parcel delivered to a customer's door"
      },
      {
        "src": "/linnworks/shipping-integrations/index/photo-2.webp",
        "width": 1200,
        "height": 800,
        "alt": "Managing an online store on a laptop"
      }
    ]
  },
  "apps": {
    "kicker": "Our App",
    "heading": "Build Audience and Grow Your Business",
    "lead": "Offering tailored solutions to meet your unique needs with our shipping integrations."
  },
  "about": {
    "kicker": "",
    "heading": "Shipping Integrations",
    "paragraphs": [
      "At Rishvi Ltd, our experience as a certified Linnworks customization partner spans more than a decade. We specialize in developing streamlined shipping integrations, with over 5 successful implementations aimed at simplifying the shipping process for Linnworks users.",
      "Whether you’re looking to streamline shipping label generation, automate tracking updates, or enhance overall shipping efficiency, Rishvi Ltd is your trusted partner. With our extensive experience and expertise in Linnworks customization, we’re here to help you harness the power of shipping integrations and achieve your business goals with ease."
    ],
    "image": {
      "src": "/linnworks/shipping-integrations/index/code.webp",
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
      "title": "1. What services does Rishvi Ltd provide as a certified Linnworks customization partner?",
      "text": "As a certified Linnworks customization partner, Rishvi Ltd offers a range of services including custom workflows, SQL custom scripts, macros, shipping integrations, and more. Our expertise spans over 13 years, during which we’ve developed tailored solutions to meet the diverse needs of Linnworks users."
    },
    {
      "title": "2. What advantages do Rishvi Ltd’s shipping integrations offer for Linnworks users?",
      "text": "Our shipping integrations enable Linnworks users to generate shipping labels directly from the Linnworks interface without any manual work. We’ve developed more than 5 shipping integrations, allowing users to streamline the entire shipping process, from label creation to tracking details update, and achieve automation and efficiency in their operations."
    },
    {
      "title": "3. How can custom workflows benefit my business within Linnworks?",
      "text": "Custom workflows in Linnworks allow businesses to automate processes, synchronize data, and optimize operations to align with their specific requirements and objectives. Whether it’s automating order processing, managing inventory, or generating custom reports, we can design workflows that streamline your workflows and enhance efficiency."
    },
    {
      "title": "4. Can Rishvi Ltd assist with SQL custom scripts for Linnworks?",
      "text": "Absolutely! We’ve developed over 850 SQL custom scripts for Linnworks users to generate customized reports, analyze data, and make informed business decisions. Our scripts are tailored to your specific reporting needs and designed to provide actionable insights to drive growth and efficiency."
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

export const integrationCards: { name: string; text: string; href: RoutePath }[] = [
  { name: "DHL DE Integration", text: "The DHL DE integration provides the capability to configure shipping services and print shipping labels through Linnworks.", href: routes.dhlDeIntegration },
  { name: "Stream Integration", text: "The Stream integration enables route assignment and delivery updates through Linnworks for efficient logistics.", href: routes.streamShippingIntegration },
  { name: "Stream Shipping and Planning", text: "The Stream Shipping and Planning integration enables route assignment and delivery updates through Linnworks for efficient logistics management.", href: routes.streamShippingAndPlanning },
]

/** The pages under Shipping Integration, as on rishvi.co.uk */
export const integrationPages: AppPageData[] = [
  {
    "slug": "dhl-de-integration",
    "name": "DHL DE Integration",
    "metaTitle": "DHL DE Integration | Seamless Integration Solutions by Rishvi Ltd",
    "metaDescription": "Rishvi Ltd. offers comprehensive DHL DE integration services to streamline your logistics operations.",
    "kicker": "DHL DE Integration",
    "heading": "Efficient shipping with DHL DE integration",
    "intro": [
      "The DHL DE integration provides the capability to configure shipping services and print shipping labels through Linnworks.",
      "This was created by a member of the Rishvi Ltd customization team as a 3rd Party Integration to showcase external shipping integrations.",
      "DHL DE integration only supports label printing. Label Cancellation and Manifesting Quotes are not supported."
    ],
    "listLead": "Integrate DHL DE Shipping services with Linnworks",
    "list": [
      "Print DHL DE shipping labels from Linnworks",
      "Create manifest for Printed shipping labels from Linnworks",
      "Submit manifest to DHL DE"
    ],
    "images": [
      {
        "src": "/linnworks/shipping-integrations/dhl-de-integration/photo-1.webp",
        "width": 1200,
        "height": 800,
        "alt": "DHL DE Integration 2"
      },
      {
        "src": "/linnworks/shipping-integrations/dhl-de-integration/photo-2.webp",
        "width": 1200,
        "height": 674,
        "alt": "DHL DE Integration"
      }
    ],
    "sections": []
  },
  {
    "slug": "stream-shipping-integration",
    "name": "Stream Shipping Integration",
    "metaTitle": "Stream Shipping Integration for Linnworks | Rishvi Ltd",
    "metaDescription": "Stream Shipping Integration for Linnworks: route planning, automated delivery notifications, real-time tracking and proof of delivery for own-fleet logistics.",
    "kicker": "Stream Integration",
    "heading": "Automate Shipping, Delivery Planning and Tracking with Stream",
    "intro": [
      "The Stream integration connects the Linnworks Order Management System with the Stream logistics platform to automate shipment processing, route planning, shipping label generation, and delivery tracking.",
      "This integration enables orders created in Linnworks to be automatically sent to Stream for shipment processing. Once shipments are created, Stream synchronizes shipment details, tracking numbers, and delivery updates back to Linnworks.",
      "By connecting these systems, businesses can streamline their fulfillment workflow, reduce manual operations, and gain full visibility of shipment processing."
    ],
    "images": [
      {
        "src": "/linnworks/shipping-integrations/stream-shipping-integration/logo.webp",
        "width": 1112,
        "height": 1047,
        "alt": "Stream Shipping Integration"
      }
    ],
    "sections": [
      {
        "kind": "topics",
        "kicker": "How It Works",
        "heading": "How the Stream Integration Works in Linnworks",
        "topics": [
          {
            "title": "Integration Overview",
            "blocks": [
              {
                "text": "The Stream integration provides seamless communication between Linnworks and the Stream logistics platform through secure API services."
              },
              {
                "text": "Orders managed in Linnworks can be automatically transferred to Stream for shipment creation and delivery planning. After shipments are processed in Stream, the integration synchronizes shipment information back to Linnworks."
              },
              {
                "label": "Key Capabilities:"
              },
              {
                "list": [
                  "Automated order synchronization",
                  "Shipment creation in Stream",
                  "Delivery route planning",
                  "Shipping label generation",
                  "Tracking number synchronization",
                  "Real-time delivery status updates"
                ]
              },
              {
                "text": "This integration helps businesses manage shipping operations efficiently while maintaining accurate order records in Linnworks."
              }
            ]
          },
          {
            "title": "System Architecture",
            "blocks": [
              {
                "text": "The Stream integration uses a service-based architecture to connect Linnworks and the Stream platform."
              },
              {
                "label": "Core Components"
              },
              {
                "list": [
                  "Linnworks Order Management System : Handles order management, inventory control, and dispatch processes.",
                  "Stream Logistics Platform : Processes shipments, manages delivery routes, and handles shipment tracking.",
                  "Integration Service Layer : Acts as a middleware service that synchronizes data between Linnworks and Stream using API communication."
                ]
              },
              {
                "label": "Data Flow"
              },
              {
                "steps": [
                  "Orders are created in Linnworks.",
                  "Orders are sent to the Stream platform through the integration service.",
                  "Stream processes shipments and assigns delivery runs.",
                  "Shipment information and tracking numbers are generated.",
                  "Shipment updates are synchronized back to Linnworks."
                ]
              },
              {
                "text": "This architecture ensures reliable communication and real-time synchronization between both platforms."
              }
            ]
          },
          {
            "title": "Installation and Setup",
            "blocks": [
              {
                "text": "Before configuring the Stream integration, the following prerequisites must be available."
              },
              {
                "label": "Prerequisites"
              },
              {
                "list": [
                  "Active Linnworks account",
                  "Access to the Stream platform",
                  "Stream API credentials",
                  "Warehouse configuration in Linnworks",
                  "Sender address configuration"
                ]
              },
              {
                "label": "Integration Setup Steps"
              },
              {
                "steps": [
                  "Configure API credentials for Stream.",
                  "Connect the Stream integration service.",
                  "Configure warehouse details.",
                  "Set up sender address information.",
                  "Map shipping services between Linnworks and Stream.",
                  "Enable order synchronization."
                ]
              },
              {
                "text": "Once configured, the integration will automatically process orders and shipments."
              }
            ]
          },
          {
            "title": "Service Configuration",
            "blocks": [
              {
                "text": "Shipping services define how orders are processed and delivered through the Stream platform."
              },
              {
                "label": "Each shipping service configuration includes:"
              },
              {
                "list": [
                  "Service name",
                  "Service identifier",
                  "Delivery method",
                  "Label generation settings",
                  "Warehouse mapping",
                  "Service options"
                ]
              },
              {
                "text": "This configuration allows different shipping methods in Linnworks to be mapped to corresponding services in Stream."
              },
              {
                "text": "Businesses can configure multiple shipping services depending on their delivery requirements."
              }
            ]
          },
          {
            "title": "Label Configuration",
            "blocks": [
              {
                "text": "The Stream integration supports on-demand shipping label generation during the dispatch process."
              },
              {
                "text": "Shipping labels can be configured with several options to match warehouse requirements."
              },
              {
                "label": "Label Configuration Options"
              },
              {
                "list": [
                  "Label format",
                  "Number of label copies",
                  "Printing configuration",
                  "Label generation method"
                ]
              },
              {
                "text": "Labels can be generated directly from Linnworks when orders are dispatched, allowing warehouse staff to print labels quickly during the fulfillment process."
              }
            ]
          },
          {
            "title": "Order Synchronization",
            "blocks": [
              {
                "text": "Order synchronization ensures that orders created in Linnworks are automatically transferred to the Stream platform for shipment processing."
              },
              {
                "label": "Order Sync Features"
              },
              {
                "list": [
                  "Automatic order transfer",
                  "Dispatch synchronization",
                  "Configurable order lookback period",
                  "Validation checks before submission"
                ]
              },
              {
                "text": "Orders are validated before being sent to Stream to ensure that shipment data such as delivery address and service information is accurate."
              },
              {
                "text": "This prevents processing errors and ensures smooth shipment creation."
              }
            ]
          },
          {
            "title": "Identifiers and Order Status",
            "blocks": [
              {
                "text": "The integration uses identifiers to track the status of orders and shipments during processing."
              },
              {
                "label": "Identifier Types"
              },
              {
                "list": [
                  "Sent to Stream : Indicates that the order has been successfully transferred to the Stream platform.",
                  "Error from Stream : Indicates that the order failed validation or encountered processing errors.",
                  "Run Identifier : Defines the delivery route assigned to the shipment.",
                  "Day Identifier : Specifies the delivery day for the shipment.",
                  "Sequence Identifier : Controls the delivery order within a route."
                ]
              },
              {
                "text": "These identifiers help manage logistics workflows and delivery planning."
              }
            ]
          },
          {
            "title": "Delivery Runs, Days and Sequence Configuration",
            "blocks": [
              {
                "text": "Stream supports delivery route management using configurable runs, days, and sequences."
              },
              {
                "list": [
                  "Delivery Runs : A delivery run represents a specific delivery route used for dispatching shipments.",
                  "Day Configuration : Each shipment can be assigned to a specific delivery day depending on scheduling requirements.",
                  "Sequence Configuration : Sequences determine the order in which shipments are delivered along a route."
                ]
              },
              {
                "text": "These configurations help logistics teams optimize delivery planning and route management."
              }
            ]
          },
          {
            "title": "Tracking and Shipment Updates",
            "blocks": [
              {
                "text": "Once shipments are created in Stream, the integration synchronizes shipment information with Linnworks."
              },
              {
                "label": "Shipment Updates Include"
              },
              {
                "list": [
                  "Shipment creation confirmation",
                  "Tracking number assignment",
                  "Dispatch status updates",
                  "Delivery completion status"
                ]
              },
              {
                "text": "Shipment updates may be delivered through API responses or webhook notifications, ensuring real-time updates in Linnworks."
              },
              {
                "text": "This allows teams to monitor shipment progress directly within the order management system."
              }
            ]
          },
          {
            "title": "Troubleshooting",
            "blocks": [
              {
                "text": "During integration usage, certain issues may occasionally occur."
              },
              {
                "list": [
                  "Orders Not Sending to Stream : Verify API credentials and confirm that shipping services are correctly configured.",
                  "Validation Errors : Check that order details such as shipping address, service selection, and warehouse configuration are valid.",
                  "Missing Tracking Numbers : Ensure that shipments were successfully created in Stream.",
                  "Webhook Issues : Verify webhook endpoints and ensure that update notifications are enabled."
                ]
              },
              {
                "text": "Proper configuration and validation checks help prevent most integration issues."
              }
            ]
          },
          {
            "title": "Best Practices",
            "blocks": [
              {
                "text": "To ensure optimal performance of the Stream integration, the following practices are recommended."
              },
              {
                "list": [
                  "Configure shipping services carefully to match Stream delivery options.",
                  "Validate order data before dispatching shipments.",
                  "Regularly monitor shipment synchronization logs.",
                  "Ensure webhook endpoints are active for tracking updates.",
                  "Test shipment creation and label generation before using the integration in production."
                ]
              },
              {
                "text": "Following these practices helps maintain reliable and efficient shipping operations."
              }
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
            "title": "Access Integration Settings",
            "blocks": [
              {
                "text": "Log in to your Linnworks account and navigate to the integration configuration area."
              },
              {
                "list": [
                  "Open Linnworks Admin Panel",
                  "Navigate to Settings",
                  "Locate the Shipping Integrations or Custom Integrations section",
                  "Select Stream Integration"
                ]
              },
              {
                "image": {
                  "src": "/linnworks/shipping-integrations/stream-shipping-integration/step-1.webp",
                  "width": 480,
                  "height": 614,
                  "alt": "Step 1: Access Integration Settings"
                }
              },
              {
                "text": "This is where the Stream service configuration will be added."
              }
            ]
          },
          {
            "title": "Configure API Credentials",
            "blocks": [
              {
                "text": "To enable communication between Linnworks and Stream, the integration must be connected using Stream API credentials."
              },
              {
                "text": "You will need to enter:"
              },
              {
                "list": [
                  "Stream API Endpoint",
                  "API Key",
                  "Authentication Token",
                  "Account Identifier (if required)"
                ]
              },
              {
                "text": "These credentials allow the integration service to securely send and receive shipment data."
              }
            ]
          },
          {
            "title": "Configure Sender Address",
            "blocks": [
              {
                "text": "The sender address represents the warehouse or business location from which shipments will be dispatched."
              },
              {
                "text": "Provide the following details:"
              },
              {
                "list": [
                  "Sender name",
                  "Company name",
                  "Warehouse address",
                  "City",
                  "Postal code",
                  "Country",
                  "Contact phone number"
                ]
              },
              {
                "text": "This information is used by Stream when generating shipments and shipping labels."
              }
            ]
          },
          {
            "title": "Configure Warehouse Mapping",
            "blocks": [
              {
                "text": "Warehouses in Linnworks must be mapped to the corresponding shipment locations used in the Stream platform."
              },
              {
                "text": "This ensures that orders dispatched from specific warehouses are correctly processed in Stream."
              },
              {
                "text": "During configuration:"
              },
              {
                "list": [
                  "Select the Linnworks warehouse",
                  "Assign the corresponding Stream depot or location",
                  "Save the mapping configuration"
                ]
              },
              {
                "text": "This mapping allows shipments to be processed from the correct logistics location."
              }
            ]
          },
          {
            "title": "Configure Shipping Services",
            "blocks": [
              {
                "text": "Shipping services must be mapped between Linnworks and Stream so that orders use the correct delivery method."
              },
              {
                "text": "For each shipping service you should configure:"
              },
              {
                "list": [
                  "Service name",
                  "Service identifier",
                  "Delivery method",
                  "Label generation settings",
                  "Default warehouse configuration"
                ]
              },
              {
                "text": "Multiple services can be configured depending on the delivery options offered to customers."
              }
            ]
          },
          {
            "title": "Configure Label Settings",
            "blocks": [
              {
                "text": "The integration allows shipping labels to be generated automatically during dispatch."
              },
              {
                "text": "Configure label settings including:"
              },
              {
                "list": [
                  "Label format",
                  "Number of label copies",
                  "Printing preferences",
                  "Label generation trigger"
                ]
              },
              {
                "text": "This ensures that warehouse staff can generate labels quickly during order fulfillment."
              }
            ]
          },
          {
            "title": "Enable Order Synchronization",
            "blocks": [
              {
                "text": "Once services and warehouses are configured, order synchronization can be activated."
              },
              {
                "text": "Enable:"
              },
              {
                "list": [
                  "Automatic order transfer",
                  "Dispatch synchronization",
                  "Order lookback period"
                ]
              },
              {
                "text": "Orders assigned with Stream as the shipping vendor will automatically be sent to the Stream platform for shipment processing."
              }
            ]
          },
          {
            "title": "Configure Delivery Runs and Routing",
            "blocks": [
              {
                "text": "Stream supports delivery planning using delivery runs."
              },
              {
                "text": "During configuration you may define:"
              },
              {
                "list": [
                  "Delivery run identifiers",
                  "Delivery day assignments",
                  "Delivery sequence rules"
                ]
              },
              {
                "text": "This helps organize shipments into optimized delivery routes."
              }
            ]
          },
          {
            "title": "Enable Tracking Synchronization",
            "blocks": [
              {
                "text": "Tracking synchronization allows shipment tracking numbers and delivery updates to be automatically returned to Linnworks."
              },
              {
                "text": "Configure:"
              },
              {
                "list": [
                  "Shipment tracking updates",
                  "Webhook notifications",
                  "Delivery status synchronization"
                ]
              },
              {
                "text": "This ensures order records remain up to date."
              }
            ]
          },
          {
            "title": "Test the Integration",
            "blocks": [
              {
                "text": "Before using the integration in production, run test orders to verify the setup."
              },
              {
                "text": "Testing should confirm:"
              },
              {
                "list": [
                  "Orders are successfully sent to Stream",
                  "Shipments are created correctly",
                  "Labels generate properly",
                  "Tracking numbers sync back to Linnworks"
                ]
              },
              {
                "text": "Testing ensures the integration is working correctly before live operations begin."
              }
            ]
          },
          {
            "title": "Activate the Integration",
            "blocks": [
              {
                "text": "Once testing is complete, the Stream integration can be activated for live order processing."
              },
              {
                "text": "Orders assigned to Stream as the shipping vendor will automatically begin syncing to the Stream platform for shipment creation and delivery planning."
              }
            ]
          }
        ],
        "installUrl": "https://apps.linnworks.net/Authorization/Authorize/f7b52512-9d86-46bf-8466-512258684498"
      },
      {
        "kind": "topics",
        "kicker": "Why Us",
        "heading": "Why Choose Rishvi for Stream Integration",
        "lead": "Rishvi provides professional Linnworks integration services designed to help businesses automate logistics workflows and improve fulfillment operations.",
        "topics": [
          {
            "title": "Our team assists businesses with",
            "blocks": [
              {
                "list": [
                  "Stream integration setup",
                  "Shipping service configuration",
                  "Logistics workflow optimization",
                  "Integration testing and validation",
                  "Ongoing technical support"
                ]
              },
              {
                "text": "We ensure that the Stream integration is configured correctly and operates seamlessly within your Linnworks environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "slug": "stream-shipping-and-planning",
    "name": "Stream Shipping and Planning",
    "metaTitle": "Stream Shipping and Planning for Linnworks | Rishvi Ltd",
    "metaDescription": "Connect Linnworks with Stream for real-time delivery tracking, route planning, barcode scanning and returns, improving fulfilment and customer experience.",
    "kicker": "Stream Shipping and Planning",
    "heading": "Stream Shipping and Planning Integration for Linnworks",
    "intro": [
      "The Stream - Linnworks integration is designed to automate and simplify order dispatch, delivery route planning, and tracking, all directly within Linnworks.",
      "Once Stream is selected as the shipping vendor for an order, The integration automatically transfers the order to Stream, manages route planning, and syncs all key updates back to Linnworks."
    ],
    "images": [
      {
        "src": "/linnworks/shipping-integrations/stream-shipping-and-planning/logo.webp",
        "width": 1112,
        "height": 1047,
        "alt": "Stream Shipping Integration"
      }
    ],
    "sections": [
      {
        "kind": "topics",
        "kicker": "How It Works",
        "heading": "When you assign Stream as the shipping vendor on an order",
        "topics": [
          {
            "title": "Sync from Linnworks to Stream",
            "blocks": [
              {
                "list": [
                  "Orders in Linnworks allocated with Vendor = Stream are automatically sent to Stream every 15 minutes.",
                  "This transfer includes all necessary order details for route planning and dispatch."
                ]
              }
            ]
          },
          {
            "title": "Route Planning in Stream",
            "blocks": [
              {
                "label": "Once the order appears in Stream:"
              },
              {
                "list": [
                  "Planning the shipment.",
                  "Select the Service & Service Level",
                  "Add Route Information (Optional)",
                  "Select the Stock Location (if not set in Linnworks)",
                  "Set the On Hand Date (if not set in Linnworks)",
                  "Select the Delivery Method",
                  "Set Unload and Assembly Time",
                  "Select the Planned Slot",
                  "Confirm Slot (Optional)",
                  "Add Driver Notes (Optional)",
                  "Save the Order",
                  "Go to Advanced Planning",
                  "Select the Order from the “Unplanned” section of the screen and drag it to the “Selected Run” section.",
                  "Enter the Run Details:",
                  "The Run Number should be added in the description (this will be reflected in Linnworks).",
                  "Click Save.",
                  "Locate the Runs from “Runs (DD/MM/YY, DD/MM/YY)”.",
                  "Select the Driver and Vehicle (this information will be reflected in Linnworks).",
                  "Click the Route button to route the order.",
                  "Lock the Order to finalise the routing."
                ]
              },
              {
                "text": "This completes routing and planning directly in the Stream Portal"
              }
            ]
          },
          {
            "title": "Webhook Trigger from Stream",
            "blocks": [
              {
                "list": [
                  "A webhook is triggered when a route is Locked in Stream.",
                  "This updates Linnworks in real time with route and dispatch details."
                ]
              }
            ]
          },
          {
            "title": "Sync from Stream to Linnworks",
            "blocks": [
              {
                "text": "When the delivery route is locked in Stream, Linnworks is updated with:"
              },
              {
                "list": [
                  "Dispatch Date",
                  "Dispatch Day (Visual Order Identifier)",
                  "Run Number (Visual Order Identifier)",
                  "Van Registration Number (Stored as Order Extended Property)",
                  "Delivery Routing Sequence (Stored as Order Extended Property)",
                  "Additional Extended Properties (if required by Stream)"
                ]
              }
            ]
          }
        ]
      },
      {
        "kind": "cards",
        "kicker": "Benefits",
        "heading": "Key Features & Benefits",
        "items": [
          {
            "title": "Automated Order Flow",
            "points": [
              "No manual steps - orders allocated to Stream are sent automatically."
            ]
          },
          {
            "title": "Label Printing from Linnworks",
            "points": [
              "Generate shipping labels directly in Linnworks.",
              "Supports multi-label printing, parcel splitting, and servicespecific formats."
            ]
          },
          {
            "title": "Real-Time Tracking Updates",
            "points": [
              "Tracking numbers generated in Stream sync automatically back to Linnworks."
            ]
          },
          {
            "title": "Accurate Delivery Planning",
            "points": [
              "All key route details (dispatch date, van allocation, run number, etc.) are synced to Linnworks for visibility."
            ]
          },
          {
            "title": "Exchange & Collection Support",
            "points": [
              "Integrated process for orders involving both delivery and product collection."
            ]
          }
        ]
      },
      {
        "kind": "topics",
        "kicker": "Management",
        "heading": "Order Processing & Route Updates",
        "lead": "When an order is closed or locked into a delivery route in Stream:",
        "topics": [
          {
            "title": "Trigger",
            "blocks": [
              {
                "text": "Stream sends a webhook with all necessary route details."
              }
            ]
          },
          {
            "title": "Update Linnworks",
            "blocks": [
              {
                "list": [
                  "Dispatch Date → Updated in Linnworks.",
                  "Dispatch Day (Visual Identifier) → Synced to Linnworks.",
                  "Run Number (Visual Identifier) → Synced to Linnworks.",
                  "Delivery Routing Sequence (stream_GroupSequence) → Stored as an extended property.",
                  "Driver Name Stream_driverName",
                  "Vehicle Name Stream_vehicleName",
                  "Driver Notes Stream_driverNotes",
                  "Other properties → Added as required by Stream."
                ]
              }
            ]
          }
        ]
      },
      {
        "kind": "cards",
        "kicker": "",
        "heading": "The Stream-Linnworks integration allows businesses to:",
        "items": [
          {
            "title": "Automate order transfer and updates.",
            "points": []
          },
          {
            "title": "Print labels and manage shipments in one place.",
            "points": []
          },
          {
            "title": "Maintain accurate tracking and route visibility.",
            "points": []
          },
          {
            "title": "Handle exchanges efficiently with integrated delivery and collection.",
            "points": []
          }
        ],
        "image": {
          "src": "/linnworks/shipping-integrations/stream-shipping-and-planning/logistics-yard.webp",
          "width": 900,
          "height": 600,
          "alt": "Aerial view of a logistics yard"
        }
      },
      {
        "kind": "topics",
        "kicker": "Management",
        "heading": "Exchange Process (Returns & Replacements)",
        "topics": [
          {
            "title": "Identification in Linnworks",
            "blocks": [
              {
                "text": "Orders flagged with a Stream service containing “pickup” are automatically recognised as Exchange Orders."
              }
            ]
          },
          {
            "title": "Notification to Stream",
            "blocks": [
              {
                "text": "Stream receives the flagged Exchange order and is instructed to handle:"
              },
              {
                "list": [
                  "Collection of returned items."
                ]
              }
            ]
          },
          {
            "title": "API Integration for Exchange Handling",
            "blocks": [
              {
                "label": "When an exchange is created in Linnworks:"
              },
              {
                "list": [
                  "An API request registers the exchange in Stream.",
                  "Background services call backend functions to process the exchange."
                ]
              }
            ]
          },
          {
            "title": "Continuous Sync",
            "blocks": [
              {
                "text": "Updates to Exchange orders in Linnworks are sent to Stream every 15 minutes until the route is marked Closed in Stream."
              }
            ]
          }
        ]
      },
      {
        "kind": "topics",
        "kicker": "",
        "heading": "Updating Stream from Linnworks Changes",
        "topics": [
          {
            "title": "Changes to Sync",
            "blocks": [
              {
                "list": [
                  "Dispatch Date",
                  "Order Status",
                  "Customer Details (Address, Contact Info)",
                  "Product Quantity or SKU changes",
                  "Tracking information"
                ]
              }
            ]
          },
          {
            "title": "Sending Updates to Stream API",
            "blocks": [
              {
                "list": [
                  "Extract updated details from Linnworks.",
                  "Format according to Stream API requirements.",
                  "Send updates to Stream API to maintain consistency."
                ]
              }
            ]
          }
        ]
      },
      {
        "kind": "steps",
        "kicker": "Our App",
        "heading": "Steps to Configure Stream Shipping in Linnworks",
        "steps": [
          {
            "title": "Click on Shipping in the left-hand menu, then select Shipping Integrations from the submenu.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/shipping-integrations/stream-shipping-and-planning/step-1.webp",
                  "width": 903,
                  "height": 378,
                  "alt": "Step 1: Click on Shipping in the left-hand menu, then select Shipping Integrations from the submenu."
                }
              }
            ]
          },
          {
            "title": "Click on the Add Integration button in the top-right corner of the Shipping Integrations screen.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/shipping-integrations/stream-shipping-and-planning/step-2.webp",
                  "width": 903,
                  "height": 210,
                  "alt": "Step 2: Click on the Add Integration button in the top-right corner of the Shipping Integrations screen."
                }
              }
            ]
          },
          {
            "title": "Search for Stream Shipping Integration in the search bar, then click Integrate.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/shipping-integrations/stream-shipping-and-planning/step-3.webp",
                  "width": 903,
                  "height": 192,
                  "alt": "Step 3: Search for Stream Shipping Integration in the search bar, then click Integrate."
                }
              }
            ]
          },
          {
            "title": "In the Add Stream Shipping Integration pop-up, enter a unique Account Name for reference, then click Next.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/shipping-integrations/stream-shipping-and-planning/step-4.webp",
                  "width": 888,
                  "height": 255,
                  "alt": "Step 4: In the Add Stream Shipping Integration pop-up, enter a unique Account Name for reference, then click Next."
                }
              }
            ]
          },
          {
            "title": "Enter the Client ID and Client Secret provided by Stream or the channel partner.",
            "blocks": [
              {
                "text": "Select Is Live Account if you wish to use the live Stream environment."
              },
              {
                "image": {
                  "src": "/linnworks/shipping-integrations/stream-shipping-and-planning/step-5.webp",
                  "width": 888,
                  "height": 354,
                  "alt": "Step 5: Enter the Client ID and Client Secret provided by Stream or the channel partner."
                }
              }
            ]
          },
          {
            "title": "Enter the Sender Address details, including: Contact Name, Company Name, Address (Street, Town/City, Region, Country). Click Next to proceed.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/shipping-integrations/stream-shipping-and-planning/step-6.webp",
                  "width": 885,
                  "height": 597,
                  "alt": "Step 6: Enter the Sender Address details, including: Contact Name, Company Name, Address (Street, Town/City, Region, Country). Click Next to proceed."
                }
              }
            ]
          },
          {
            "title": "Configure the Account Settings",
            "blocks": [
              {
                "list": [
                  "Order Sync, Sync orders to Stream when selected.",
                  "Dispatch Sync, Update dispatch dates when selected.",
                  "Use Default Location, If selected, the Default Location will be sent to Stream.",
                  "Default Location, Enter the depot name in Stream where you want orders assigned.",
                  "Order Sync Days, Set the number of days to send orders to Stream (default: 10 days).",
                  "Send Change to Stream, If selected, any updates made in Linnworks after sending the order will be updated in Stream.",
                  "Hands On Date, If selected, the order will be sent to Stream with the hand-on date matching the order received date."
                ]
              },
              {
                "image": {
                  "src": "/linnworks/shipping-integrations/stream-shipping-and-planning/step-7.webp",
                  "width": 894,
                  "height": 570,
                  "alt": "Step 7: Configure the Account Settings"
                }
              },
              {
                "text": "Click Next to continue."
              }
            ]
          },
          {
            "title": "Select the Label Reference type",
            "blocks": [
              {
                "list": [
                  "Linnworks Order ID, The label will print the Linnworks order number.",
                  "Channel Reference, The label will print the channel reference."
                ]
              },
              {
                "image": {
                  "src": "/linnworks/shipping-integrations/stream-shipping-and-planning/step-8.webp",
                  "width": 894,
                  "height": 252,
                  "alt": "Step 8: Select the Label Reference type"
                }
              },
              {
                "text": "Click Next to proceed."
              }
            ]
          },
          {
            "title": "In the Shipping Integrations list, locate the Stream Shipping Integration you just set up and click on the Services icon under the Actions column.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/shipping-integrations/stream-shipping-and-planning/step-9.webp",
                  "width": 903,
                  "height": 216,
                  "alt": "Step 9: In the Shipping Integrations list, locate the Stream Shipping Integration you just set up and click on the Services icon under the Actions column."
                }
              }
            ]
          },
          {
            "title": "Click on Add Service to create a new shipping service.",
            "blocks": [
              {
                "list": [
                  "If the Service Name contains “Pick-up”, the service will be configured to send a collection request rather than a delivery.",
                  "Once all services are added, click Finish to complete the setup."
                ]
              },
              {
                "image": {
                  "src": "/linnworks/shipping-integrations/stream-shipping-and-planning/step-10.webp",
                  "width": 903,
                  "height": 531,
                  "alt": "Step 10: Click on Add Service to create a new shipping service."
                }
              },
              {
                "text": "The Stream-Linnworks shipping and planning integration setup is now complete, enabling seamless order syncing, route planning, label printing, and tracking updates directly within Linnworks for streamlined shipping operations"
              }
            ]
          }
        ],
        "installUrl": "https://apps.linnworks.net/Authorization/Authorize/8e07955e-39ad-42d8-b7da-6cc8d37934c3"
      }
    ]
  }
]
