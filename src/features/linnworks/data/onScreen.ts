import { routes, type RoutePath } from '@/shared/config/routes'
import type { AppPageData } from '../linnworks.types'

/** The words of the On Screen Automation page, as on rishvi.co.uk/linnworks/on-screen-automation/ */
export const onScreenHub = {
  "meta": {
    "title": "Linnworks On Screen Automation | Rishvi Ltd",
    "description": "Rishvi Ltd provides on screen automation solutions to streamline and automate your on-screen processes."
  },
  "intro": {
    "kicker": "On Screen Automation",
    "heading": "Introducing On-Screen Automation for Linnworks:",
    "paragraphs": [
      "Leverage the power of on-screen automation with the latest automationfor Linnworks. This innovative tool revolutionizes the way you interact with Linnworks, streamlining your workflows and boosting productivity like never before."
    ],
    "images": [
      {
        "src": "/linnworks/on-screen-automation/index/photo-1.webp",
        "width": 1200,
        "height": 721,
        "alt": "Robotic arm working in a factory"
      }
    ]
  },
  "apps": {
    "kicker": "Our App",
    "heading": "Build Audience and Grow Your Business",
    "lead": "Offering tailored solutions to meet your unique needs with our Custom Scripts."
  },
  "about": {
    "paragraphs": [
      "workflows that seamlessly align with our clients’ business objectives and operational preferences.With our proven track record and Linnworks certification, businesses can trust us to build robust solutions for channel integration. Our solution not only connect businesses to Linnworks but also facilitates collaboration and growth opportunities. By enabling businesses to open their channels for multiple users to join their selling platform, we foster a collaborative ecosystem that enhances reach and boost sales potential."
    ],
    "image": {
      "src": "/linnworks/on-screen-automation/index/robot.webp",
      "width": 1200,
      "height": 694,
      "alt": "Robotic arm on display"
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

export const onScreenCards: { name: string; text: string; href: RoutePath }[] = [
  { name: "Change Despatch Date", text: "Adjust despatch dates easily for flexible order management", href: routes.changeDespatchDate },
  { name: "Package Splitter", text: "Split packages efficiently for streamlined shipping and delivery", href: routes.packageSplitter },
  { name: "Run Macro", text: "Run Macro enables scheduled or manual execution of automation scripts within Linnworks", href: routes.runMacro },
  { name: "Rename SKU", text: "Rename SKU allows automatic renaming of SKUs based on custom rules in Linnworks", href: routes.renameSku },
]

/** The pages under On Screen Automation, as on rishvi.co.uk */
export const onScreenPages: AppPageData[] = [
  {
    "slug": "change-despatch-date",
    "name": "Change Despatch Date",
    "metaTitle": "Change Despatch Date Linnworks Macro | Rishvi Ltd",
    "metaDescription": "Rishvi Ltd offers a Change Despatch Date service, allowing businesses to easily modify despatch dates for their orders.",
    "kicker": "RIS-PG-1002",
    "heading": "Change Despatch Date",
    "intro": [
      "The Change Despatch Date of single or multiple orders in Linnworks streamlines order management by allowing users to select one or multiple orders and easily adjust the despatch date. This automation simplifies the process of rescheduling orders, improving efficiency in managing order fulfilment timelines."
    ],
    "listLead": "For Multiple Orders:",
    "list": [
      "Go to Open Orders.",
      "Select Multiple Orders.",
      "Once the Multiple Orders are selected, follow the same instructions as below, starting from step 2."
    ],
    "images": [
      {
        "src": "/linnworks/on-screen-automation/change-despatch-date/photo-1.webp",
        "width": 1078,
        "height": 720,
        "alt": "Monthly planner for scheduling despatch dates"
      },
      {
        "src": "/linnworks/on-screen-automation/change-despatch-date/photo-2.webp",
        "width": 1200,
        "height": 675,
        "alt": "Parcels loaded in a delivery van ready for despatch"
      }
    ],
    "sections": [
      {
        "kind": "summary",
        "kicker": "",
        "heading": "Summary",
        "lead": "The Change Despatch Date facilitates the adjustment of despatch dates for single or multiple orders with ease. By enabling users to select and modify despatch dates efficiently, it enhances order management and ensures timely fulfilment."
      },
      {
        "kind": "steps",
        "kicker": "Our App",
        "heading": "Configure the macro",
        "lead": "From the Open Orders screen",
        "steps": [
          {
            "title": "In the Open Orders screen, find the order you need to process.",
            "blocks": [
              {
                "text": "Select the order, click on Change Despatch Date."
              },
              {
                "image": {
                  "src": "/linnworks/on-screen-automation/change-despatch-date/step-1.webp",
                  "width": 1024,
                  "height": 415,
                  "alt": "Changedate-step1"
                }
              }
            ]
          },
          {
            "title": "The Order Despatch Date screen will open.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/on-screen-automation/change-despatch-date/step-2.webp",
                  "width": 961,
                  "height": 285,
                  "alt": "Changedate-step2"
                }
              }
            ]
          },
          {
            "title": "Select despatch Date and click on save button.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/on-screen-automation/change-despatch-date/step-3.avif",
                  "width": 800,
                  "height": 250,
                  "alt": "Changedate-step3"
                }
              }
            ]
          },
          {
            "title": "Go back to the Open Order screen and verify the despatch date of order.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/on-screen-automation/change-despatch-date/step-4.webp",
                  "width": 1024,
                  "height": 297,
                  "alt": "Changedate-step4"
                }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "slug": "package-splitter",
    "name": "Package Splitter",
    "metaTitle": "Package Splitter Linnworks Macro | Rishvi Ltd",
    "metaDescription": "Rishvi Ltd offers a package splitter tool to manage and split orders into multiple packages efficiently.",
    "kicker": "RIS-PG-1001",
    "heading": "Package Splitter",
    "intro": [
      "The Split Packaging Component app on Linnworks streamlines order processing by allowing users to input an integer to determine the number of packages for splitting orders, automatically distributing order items across these packages. It optimizes order fulfilment by efficiently organizing items into multiple packages, enhancing productivity and accuracy."
    ],
    "list": [
      "Go to Orders > Dispatch Console.",
      {
        "text": "Use one of the following tabs to search for an order/item(s) that you need to process:",
        "links": [
          {
            "label": "By order ID",
            "href": "https://docs.linnworks.com/articles/documentation/by-order-id"
          },
          {
            "label": "By item barcode",
            "href": "https://docs.linnworks.com/articles/documentation/by-item-barcode"
          },
          {
            "label": "By tray",
            "href": "https://docs.linnworks.com/articles/documentation/dispatch-console-by-tray"
          }
        ]
      },
      "Once the Process Order screen opens, follow the same instructions as below, starting from step 3."
    ],
    "images": [
      {
        "src": "/linnworks/on-screen-automation/package-splitter/photo-1.webp",
        "width": 1200,
        "height": 801,
        "alt": "Team working together on laptops"
      },
      {
        "src": "/linnworks/on-screen-automation/package-splitter/photo-2.webp",
        "width": 1080,
        "height": 720,
        "alt": "Team collaborating in a modern office"
      }
    ],
    "sections": [
      {
        "kind": "summary",
        "kicker": "",
        "heading": "Summary",
        "lead": "The Split Packaging Component app on Linnworks simplifies order splitting by enabling users to specify the number of packages, automatically distributing items across them, enhancing efficiency and accuracy in order fulfilment."
      },
      {
        "kind": "steps",
        "kicker": "Our App",
        "heading": "Configure the macro",
        "lead": "Once the Assign Payment Method app is installed:",
        "steps": [
          {
            "title": "In the Open Orders screen, find the order you need to process.",
            "blocks": [
              {
                "text": "Select the order, click Action, or right-click the order and go to Process Order > Process."
              },
              {
                "image": {
                  "src": "/linnworks/on-screen-automation/package-splitter/step-1.webp",
                  "width": 1897,
                  "height": 654,
                  "alt": "Package-Splitter-step1"
                }
              }
            ]
          },
          {
            "title": "The Process Order screen will open. At the bottom of the screen, you will see the Split Into x Packages button.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/on-screen-automation/package-splitter/step-2.webp",
                  "width": 1116,
                  "height": 851,
                  "alt": "Package-Splitter-step2"
                }
              }
            ]
          },
          {
            "title": "Click the button, enter the number of packages required, and click Split Packaging.",
            "blocks": [
              {
                "text": "Info! If you split, for example, an order of 10 items into 5 packages, you will receive 1 package containing 6 items and 4 packages, each containing 1 item. This means the app will ensure at least 1 item is in each package, and any remaining items will be put into Package 1."
              },
              {
                "image": {
                  "src": "/linnworks/on-screen-automation/package-splitter/step-3.webp",
                  "width": 429,
                  "height": 339,
                  "alt": "Package-Splitter-step3"
                }
              }
            ]
          },
          {
            "title": "The left side of the screen will now show how many parts the packaging has been split into.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/on-screen-automation/package-splitter/step-4.webp",
                  "width": 1107,
                  "height": 827,
                  "alt": "Package-Splitter-step4"
                }
              }
            ]
          },
          {
            "title": "After that, you can proceed to print shipping labels for the order. Linnworks will generate as many shipping labels as there are packages.",
            "blocks": [
              {
                "text": "Info! To keep a record, an order that had its packaging split using the Package Splitter app will have the number of packages recorded under Edit Order Details > Shipping & Packaging."
              },
              {
                "image": {
                  "src": "/linnworks/on-screen-automation/package-splitter/step-5.avif",
                  "width": 800,
                  "height": 338,
                  "alt": "Package-Splitter-step5"
                }
              }
            ]
          },
          {
            "title": "If you need to remove or edit the split, you can do it from the same Process Order screen by using the Edit Packaging or the Remove Split buttons.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/on-screen-automation/package-splitter/step-6.avif",
                  "width": 800,
                  "height": 612,
                  "alt": "Package-Splitter-step6"
                }
              }
            ]
          },
          {
            "title": "When clicking the Edit Packaging button, the Split Packaging screen will open, allowing you to manually change the number of packages and move items between them.",
            "blocks": [
              {
                "image": {
                  "src": "/linnworks/on-screen-automation/package-splitter/step-7.avif",
                  "width": 800,
                  "height": 549,
                  "alt": "Package-Splitter-step7"
                }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "slug": "run-macro",
    "name": "Run Macro",
    "metaTitle": "Run Macro Button for Linnworks | Trigger Automation Instantly",
    "metaDescription": "Add a Run Macro button to Linnworks Open Orders screen and execute any scheduled macro instantly. Improve efficiency with on-demand automation.",
    "kicker": "Run Macro",
    "heading": "Execute Automation Instantly with the Run Macro Button in Linnworks",
    "intro": [
      "Rishvi Ltd’s Run Macro feature adds a convenient on-screen button to the Linnworks Open Orders screen, allowing users to trigger scheduled macros directly, without navigating to the macro configuration section.",
      "This on-demand functionality helps streamline your workflow by enabling quick execution of automation scripts exactly when and where you need them.",
      "Perfect for warehouse teams or admins who want to run scripts like label cleanup, order flagging, or rule enforcement with a single click, right from the order screen."
    ],
    "images": [
      {
        "src": "/linnworks/on-screen-automation/run-macro/photo-1.webp",
        "width": 1200,
        "height": 675,
        "alt": "Laptop running a macro"
      },
      {
        "src": "/linnworks/on-screen-automation/run-macro/photo-2.webp",
        "width": 1200,
        "height": 721,
        "alt": "Laptop on a desk"
      }
    ],
    "sections": [
      {
        "kind": "cards",
        "kicker": "Key Functionalities",
        "heading": "Key Functionalities of the Run Macro Button",
        "items": [
          {
            "title": "On-Screen Macro Execution",
            "points": [
              "Adds a clickable button directly on the Open Orders screen, making automation accessible without leaving your workflow."
            ]
          },
          {
            "title": "Run Any Scheduled Macro",
            "points": [
              "Supports triggering any existing scheduled macro from the dropdown, including discount adjustments, label fixes, routing logic, etc."
            ]
          },
          {
            "title": "No Navigation Required",
            "points": [
              "Eliminates the need to go to the Linnworks automation section or back-end settings, run it right where you're working."
            ]
          },
          {
            "title": "Ease of Use for Operations Team",
            "points": [
              "Designed with simplicity in mind, so warehouse or fulfilment staff can execute complex automation without technical knowledge."
            ]
          }
        ]
      },
      {
        "kind": "cards",
        "kicker": "Benefits",
        "heading": "Why Use the Run Macro Button by Rishvi Ltd?",
        "items": [
          {
            "title": "Boosts Operational Efficiency",
            "points": [
              "Reduces time spent navigating menus and helps execute macros in real time during fulfilment."
            ]
          },
          {
            "title": "Non-Technical Friendly",
            "points": [
              "No configuration knowledge needed, just select and run with one click."
            ]
          },
          {
            "title": "Flexible and Customizable",
            "points": [
              "Works with any scheduled macro you've set up, giving full flexibility across departments and roles."
            ]
          },
          {
            "title": "Enhances Workflow",
            "points": [
              "Empowers your team to take action quickly, whether it’s updating orders, validating data, or adjusting inventory."
            ]
          }
        ],
        "image": {
          "src": "/linnworks/on-screen-automation/run-macro/benefits.webp",
          "width": 1200,
          "height": 801,
          "alt": "Laptop on a white table"
        }
      }
    ]
  },
  {
    "slug": "rename-sku",
    "name": "Rename SKU",
    "metaTitle": "Rename SKU On-Screen Automation for Linnworks | Rishvi Ltd",
    "metaDescription": "Rename SKUs directly from Linnworks Inventory screen using Rishvi Ltd’s on-screen automation. No more CSV imports. Fast, safe, and efficient.",
    "kicker": "Rename SKU",
    "heading": "Easily Rename SKUs On Screen Without CSVs in Linnworks",
    "intro": [
      "Rishvi Ltd introduces an intuitive on-screen automation that allows users to rename SKUs directly from the Linnworks Inventory screen, no more time-consuming CSV uploads or data reimports.",
      "This tool empowers your team to make quick adjustments to SKU names with just a few clicks, making the process faster, cleaner, and fully integrated into your day-to-day operations.",
      "Ideal for businesses regularly updating product codes or simplifying internal product identifiers without breaking their workflow."
    ],
    "images": [
      {
        "src": "/linnworks/on-screen-automation/rename-sku/photo-1.webp",
        "width": 1200,
        "height": 800,
        "alt": "Glowing AI chip on a circuit board"
      },
      {
        "src": "/linnworks/on-screen-automation/rename-sku/photo-2.webp",
        "width": 1200,
        "height": 900,
        "alt": "Lines of code on a screen"
      }
    ],
    "sections": [
      {
        "kind": "cards",
        "kicker": "Key Functionalities",
        "heading": "Key Functionalities of Rename SKU Automation",
        "items": [
          {
            "title": "On-Screen Button Integration",
            "points": [
              "A dedicated Rename SKU button is added to the Linnworks Inventory screen for easy access."
            ]
          },
          {
            "title": "Select and Rename in One Click",
            "points": [
              "Simply select the SKU you wish to rename, click the button, and enter the new SKU name in the prompt, no spreadsheet needed."
            ]
          },
          {
            "title": "Instant Rename Without CSV Import",
            "points": [
              "Skip the traditional CSV preparation and import steps, changes are applied in real time to your inventory."
            ]
          },
          {
            "title": "Safe, Controlled Renaming Process",
            "points": [
              "The macro ensures a controlled update, preventing accidental duplication or invalid characters."
            ]
          }
        ]
      },
      {
        "kind": "cards",
        "kicker": "Benefits",
        "heading": "Why Use Rename SKU Automation by Rishvi Ltd?",
        "items": [
          {
            "title": "Faster Workflow",
            "points": [
              "Make SKU changes instantly without pausing your inventory or uploading files."
            ]
          },
          {
            "title": "Zero CSV Hassle",
            "points": [
              "Remove the need to prepare, upload, and validate spreadsheet files for simple changes."
            ]
          },
          {
            "title": "User-Friendly Interface",
            "points": [
              "Even non-technical users can rename SKUs with ease using the interactive prompt."
            ]
          },
          {
            "title": "On-Demand Changes",
            "points": [
              "Trigger SKU updates exactly when needed, ideal for fast-moving retail or product catalog corrections."
            ]
          }
        ],
        "image": {
          "src": "/linnworks/on-screen-automation/rename-sku/benefits.webp",
          "width": 1200,
          "height": 766,
          "alt": "Team walking through a busy warehouse aisle"
        }
      }
    ]
  }
]
