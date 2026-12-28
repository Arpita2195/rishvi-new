import type { MacroPageData } from '../linnworks.types'

/** The words and pictures of the pages under Macros, as on rishvi.co.uk. */
export const macroPages: MacroPageData[] = [
  {
    "slug": "missing-phone-number-and-email",
    "name": "Missing Phone Number and Email",
    "metaTitle": "Missing Phone Number and Email",
    "metaDescription": "Rishvi Ltd provides solutions for handling missing phone number and email addresses.",
    "installUrl": "https://apps.linnworks.net/Authorization/Authorize/f9721447-4755-4538-be32-3f48411cb886",
    "layout": "guide",
    "code": "RIS-RM-1013",
    "heading": "Missing Phone Number and Email",
    "intro": [
      "The Missing Phone Number and Email application contains a macro that runs as the Rules Engine action. This macro automatically fills in the shipping address phone number and email in the open order details with the default one from the preset configuration if it was initially empty."
    ],
    "setup": [
      "Go to Apps > Application Store > Missing Phone Number and Email > click Install and follow the on-screen instructions until the installation is complete.",
      "Configure the macro.",
      "Configure the rule in the Rules Engine screen."
    ],
    "images": [
      {
        "src": "/linnworks/macros/missing-phone-number-and-email/photo-1.webp",
        "width": 1248,
        "height": 832,
        "alt": "Order record with validated shipping phone number and email address fields"
      },
      {
        "src": "/linnworks/macros/missing-phone-number-and-email/photo-2.webp",
        "width": 1248,
        "height": 832,
        "alt": "Automated rule checking an incoming order and populating verified contact details"
      }
    ],
    "featuresLead": "Comprehensive functionality designed for efficiency and ease of use",
    "features": [
      {
        "title": "Parameter Input",
        "points": [
          "OrderIds: List of OrderIds representing the open orders for which the phone numbers and email addresses need to be checked and potentially updated.",
          "DefaultPhoneNumber: Default phone number to be used if the shipping address phone number is initially empty.",
          "DefaultEmailAddress: Default email address to be used if the shipping address email is initially empty."
        ]
      },
      {
        "title": "Rules Engine Integration",
        "points": [
          "The macro operates within a Rules Engine environment, allowing it to be triggered based on predefined conditions or scheduled intervals."
        ]
      },
      {
        "title": "Data Check and Update",
        "points": [
          "For each order in the provided list (OrderIds), the macro examines the shipping address details.",
          "If the phone number or email address is initially empty, the macro fills in the missing information with the default phone number or email address specified in the configuration."
        ]
      },
      {
        "title": "Logging and Error Handling",
        "points": [
          "The macro incorporates logging mechanisms to record its actions, ensuring transparency and facilitating troubleshooting in case of errors."
        ]
      }
    ],
    "configureLead": "Once the Missing Phone Number and Email app is installed:",
    "steps": [
      {
        "title": "Go to Apps > Macro Configuration and click + Add new configuration.",
        "image": {
          "src": "/linnworks/macros/missing-phone-number-and-email/step-1.webp",
          "width": 1874,
          "height": 505,
          "alt": "Missingnumber-step1"
        }
      },
      {
        "title": "Select the MissingPhonenumberandEmail macro and click Create Configuration.",
        "image": {
          "src": "/linnworks/macros/missing-phone-number-and-email/step-2.webp",
          "width": 1444,
          "height": 673,
          "alt": "Missingnumber-step2"
        }
      },
      {
        "title": "In the Macro Configuration screen, specify the below details and click Save:",
        "image": {
          "src": "/linnworks/macros/missing-phone-number-and-email/step-3.webp",
          "width": 1232,
          "height": 771,
          "alt": "Missingnumber-step3"
        }
      },
      {
        "title": "Make sure to enable the macro to continue with the Rules Engine configuration.",
        "image": {
          "src": "/linnworks/macros/missing-phone-number-and-email/step-4.webp",
          "width": 1773,
          "height": 41,
          "alt": "Missingnumber-step4"
        }
      }
    ],
    "usage": [
      {
        "title": "Parameters",
        "points": [
          "OrderIds: List of OrderIds representing open orders where phone numbers and email addresses need to be checked and potentially updated.",
          "DefaultPhoneNumber: Default phone number to be used if the shipping address phone number is empty.",
          "DefaultEmailAddress: Default email address to be used if the shipping address email is empty."
        ]
      },
      {
        "title": "Execution",
        "points": [
          "The macro is configured to run within a Rules Engine environment, either triggered by specific events or scheduled to execute at defined intervals.",
          "Upon execution, it takes the provided list of OrderIds and default values for phone numbers and email addresses as input.",
          "The macro iterates through each order, checks the shipping address details, and updates them if phone number or email address fields are empty."
        ]
      },
      {
        "title": "Outcome",
        "points": [
          "Orders that originally had empty shipping address phone numbers or email addresses now have them filled with default values.",
          "The macro helps ensure completeness and accuracy of shipping address information, which is crucial for communication and order processing.",
          "Through logging, administrators can track the macro's actions and monitor changes made to orders."
        ]
      }
    ]
  },
  {
    "slug": "print-shipping-label-and-save-in-ftp",
    "name": "Print Shipping Label And Save In FTP",
    "metaTitle": "Print Shipping Label and Save in FTP",
    "metaDescription": "Print shipping labels and save them to FTP automatically in Linnworks with Rishvi Ltd's macro, for faster shipping and secure archiving.",
    "installUrl": "https://apps.linnworks.net/Authorization/Authorize/d1f6733c-571d-410a-9754-738543022531",
    "layout": "guide",
    "code": "RIS-SM-1017",
    "heading": "Shipping label Print To FTP",
    "intro": [
      "The ShippingLabelAndSaveInFTP application contains a macro that runs as the Rules Engine action. In this macro user will be able to set the macro to print the order shipping label and save it with Linnworks orderId as the label name in the FTP location.It is a schedule macro.",
      "This macro facilitates the automation of shipping label generation and distribution by seamlessly integrating with FTP servers, streamlining the shipping process for businesses."
    ],
    "setup": [
      "Go to Apps > Application Store > ShippingLabelAndSaveInFTP > click Install and follow the on-screen instructions until the installation is complete.",
      "Configure the macro.",
      "Configure the rule in the screen."
    ],
    "images": [
      {
        "src": "/linnworks/macros/print-shipping-label-and-save-in-ftp/photo-1.webp",
        "width": 1280,
        "height": 720,
        "alt": "Shipping boxes next to a label printer"
      },
      {
        "src": "/linnworks/macros/print-shipping-label-and-save-in-ftp/photo-2.webp",
        "width": 1200,
        "height": 875,
        "alt": "Shipping label on a parcel"
      }
    ],
    "featuresLead": "Comprehensive functionality designed for efficiency and ease of use",
    "features": [
      {
        "title": "Generate Shipping Label",
        "points": [
          "The macro generates a shipping label based on the provided identifier."
        ]
      },
      {
        "title": "FTP Connection",
        "points": [
          "It establishes a connection to the specified FTP server using the provided credentials."
        ]
      },
      {
        "title": "Save Label",
        "points": [
          "Once the connection is established, the macro uploads the generated shipping label to the designated file path on the FTP server."
        ]
      },
      {
        "title": "Scheduled Execution",
        "points": [
          "The macro can be scheduled to run at specified intervals or times as per the requirements."
        ]
      }
    ],
    "configureLead": "Once the ShippingLabelAndSaveInFTP app is installed:",
    "steps": [
      {
        "title": "Go to Apps > Macro Configuration and click + Add new configuration.",
        "image": {
          "src": "/linnworks/macros/print-shipping-label-and-save-in-ftp/step-1.webp",
          "width": 1874,
          "height": 505,
          "alt": "Print Shipping Label And Save In FTP, step 1"
        }
      },
      {
        "title": "Select the ShippingLabelAndSaveInFTP macro and click Create Configuration.",
        "image": {
          "src": "/linnworks/macros/print-shipping-label-and-save-in-ftp/step-2.webp",
          "width": 1440,
          "height": 527,
          "alt": "Print-Shipping-step2"
        }
      },
      {
        "title": "In the Macro Configuration screen, specify the below details and click Save:",
        "image": {
          "src": "/linnworks/macros/print-shipping-label-and-save-in-ftp/step-3.webp",
          "width": 1224,
          "height": 769,
          "alt": "Print-Shipping-step3"
        }
      },
      {
        "title": "Make sure to enable the macro to continue with the schedule Engine configuration.",
        "image": {
          "src": "/linnworks/macros/print-shipping-label-and-save-in-ftp/step-4.webp",
          "width": 1677,
          "height": 42,
          "alt": "Print-Shipping-step4"
        }
      }
    ],
    "usage": [
      {
        "title": "Parameters",
        "points": [
          "identifier: Unique identifier for the shipping label.",
          "FTPServer: FTP server address.",
          "FTPUserName: Username for FTP authentication.",
          "FTPPassword: Password for FTP authentication.",
          "FTPSSL: Boolean flag indicating whether SSL is enabled for the FTP connection.",
          "FTPPort: Port number for the FTP connection.",
          "FTPFilePath: Path where the shipping label will be saved on the FTP server."
        ]
      },
      {
        "title": "Execution",
        "points": [
          "The macro is invoked with the specified parameters, such as the identifier for the shipping label and FTP server details.",
          "It processes the shipping label generation and FTP upload procedures.",
          "The execution can be either manual or scheduled based on the requirements of the shipping process."
        ]
      },
      {
        "title": "Outcome",
        "points": [
          "Upon successful execution, the shipping label associated with the provided identifier is generated and saved onto the specified FTP server at the designated file path.",
          "If any errors occur during the process, appropriate error handling mechanisms should be implemented to notify users or log issues for debugging purposes."
        ]
      }
    ]
  },
  {
    "slug": "assign-payment-method-by-source-and-sub-source",
    "name": "Assign Payment Method By Source and Sub Source",
    "metaTitle": "Assign Payment Method by Source and Sub Source",
    "metaDescription": "Assign payment methods automatically by source and sub-source in Linnworks with Rishvi Ltd's custom macro, saving time on every order.",
    "installUrl": "https://apps.linnworks.net/Authorization/Authorize/452580b5-39d8-4f08-9744-047af57b59c1",
    "layout": "guide",
    "code": "RIS-RM-1027",
    "heading": "Assign Payment Method By Source and Sub Source",
    "intro": [
      "The “Assign Payment Method By Source and SubSource” is a macro that runs as an action of the Rules Engine. It is designed to automate the assignment of payment methods to orders based on their specified source and subsource within the Linnworks platform. This macro provides users with a convenient way to streamline payment method assignment, enhancing order processing efficiency."
    ],
    "setup": [
      "Go to Apps > Application Store > Assign Payment Method > click Install and follow the on-screen instructions until the installation is complete.",
      "Configure the macro.",
      "Configure the rule in the Rules Engine screen."
    ],
    "images": [
      {
        "src": "/linnworks/macros/assign-payment-method-by-source-and-sub-source/photo-1.webp",
        "width": 1600,
        "height": 971,
        "alt": "Paying by card on a payment terminal"
      },
      {
        "src": "/linnworks/macros/assign-payment-method-by-source-and-sub-source/photo-2.webp",
        "width": 1600,
        "height": 900,
        "alt": "Contactless payment with a smartphone on a card reader"
      }
    ],
    "featuresLead": "Comprehensive functionality designed for efficiency and ease of use",
    "features": [
      {
        "title": "Payment Method Assignment",
        "points": [
          "Automatically assigns payment methods to orders based on their defined source and subsource."
        ]
      },
      {
        "title": "Source and SubSource Matching",
        "points": [
          "Matches orders with specified source and subsource criteria to ensure accurate payment method assignment."
        ]
      },
      {
        "title": "Payment Method Lookup",
        "points": [
          "Retrieves available payment methods from the Linnworks platform for selection."
        ]
      }
    ],
    "configureLead": "Once the Assign Payment Method app is installed:",
    "steps": [
      {
        "title": "Go to Apps > Macro Configuration and click + Add new configuration.",
        "image": {
          "src": "/linnworks/macros/assign-payment-method-by-source-and-sub-source/step-1.webp",
          "width": 1874,
          "height": 505,
          "alt": "Print-Shipping-step1"
        }
      },
      {
        "title": "Select the Assign Payment Method macro and click Create Configuration.",
        "image": {
          "src": "/linnworks/macros/assign-payment-method-by-source-and-sub-source/step-2.webp",
          "width": 1435,
          "height": 543,
          "alt": "Assign-Payment-step2"
        }
      },
      {
        "title": "In the Macro Configuration screen, specify the below details and click Save:",
        "image": {
          "src": "/linnworks/macros/assign-payment-method-by-source-and-sub-source/step-3.webp",
          "width": 1235,
          "height": 775,
          "alt": "Assign-Payment-step3"
        }
      },
      {
        "title": "Make sure to enable the macro to continue with the Rules Engine configuration.",
        "image": {
          "src": "/linnworks/macros/assign-payment-method-by-source-and-sub-source/step-4.webp",
          "width": 1775,
          "height": 95,
          "alt": "Assign-Payment-step4"
        }
      }
    ],
    "usage": [
      {
        "title": "Input Parameters (In Sequential Order):",
        "points": [
          "OrderIds: Array of order IDs to process.",
          "Source: Comma-separated list of source values to match against orders.",
          "SubSource: Comma-separated list of subsource values to match against orders.",
          "PaymentMethods: Comma-separated list of payment method names to assign to matching orders."
        ]
      },
      {
        "title": "Execution",
        "points": [
          "Call the macro with the necessary input parameters to initiate the payment method assignment process."
        ]
      },
      {
        "title": "Outcome",
        "points": [
          "The macro iterates through the specified orders and matches them with the provided source and subsource criteria.",
          "If a match is found, the corresponding payment method from the provided list is assigned to the order."
        ]
      }
    ]
  },
  {
    "slug": "shipping-delivery-note",
    "name": "Shipping Delivery Note",
    "metaTitle": "Shipping Delivery Note Linnworks Macro | Rishvi Ltd",
    "metaDescription": "Rishvi Ltd offers solutions for managing and generating shipping delivery notes, ensuring accurate documentation and streamlined shipping processes.",
    "installUrl": "https://apps.linnworks.net/Authorization/Authorize/bd126c74-66af-43fd-93f0-3b2e033f3fda",
    "layout": "guide",
    "code": "RIS-RM-1032",
    "heading": "Shipping Delivery Note",
    "intro": [
      "The “ShippingDeliveryNote” macro is a tool within the Linnworks platform designed to automate the process of appending delivery notes to orders. This macro streamlines the order fulfillment process by automatically adding relevant delivery notes based on specified parameters."
    ],
    "setup": [
      "Go to Apps > Application Store > UpdateDeliveryNote > click Install and follow the on-screen instructions until the installation is complete.",
      "Configure the macro.",
      "Configure the rule in the Rules Engine screen."
    ],
    "images": [
      {
        "src": "/linnworks/macros/shipping-delivery-note/photo-1.webp",
        "width": 1200,
        "height": 800,
        "alt": "Packing an order into a cardboard box"
      },
      {
        "src": "/linnworks/macros/shipping-delivery-note/photo-2.webp",
        "width": 1200,
        "height": 796,
        "alt": "Customer signing for a package delivery"
      }
    ],
    "featuresLead": "Comprehensive functionality designed for efficiency and ease of use",
    "features": [
      {
        "title": "Delivery Note Appending",
        "points": [
          "Automatically appends delivery notes to orders based on predefined criteria."
        ]
      },
      {
        "title": "Parameterized Configuration",
        "points": [
          "Allows users to specify parameters such as OrderId and AppendNotes to customize the behavior of the macro."
        ]
      },
      {
        "title": "Rules Engine Integration",
        "points": [
          "Can be integrated with the Rules Engine or scheduled for execution at specific times."
        ]
      }
    ],
    "configureLead": "Once the UpdateDeliveryNote app is installed:",
    "steps": [
      {
        "title": "Go to Apps > Macro Configuration and click + Add new configuration.",
        "image": {
          "src": "/linnworks/macros/shipping-delivery-note/step-1.webp",
          "width": 1892,
          "height": 676,
          "alt": "Shipping-notes-step1"
        }
      },
      {
        "title": "Select the UpdateDeliveryNote macro and click Create Configuration.",
        "image": {
          "src": "/linnworks/macros/shipping-delivery-note/step-2.avif",
          "width": 800,
          "height": 303,
          "alt": "Shipping-notes-step2"
        }
      },
      {
        "title": "In the Macro Configuration screen, specify the below details and click Save:",
        "image": {
          "src": "/linnworks/macros/shipping-delivery-note/step-3.avif",
          "width": 800,
          "height": 564,
          "alt": "Shipping-notes-step3"
        }
      },
      {
        "title": "Make sure to enable the macro to continue with the Rules Engine configuration.",
        "image": {
          "src": "/linnworks/macros/shipping-delivery-note/step-4.avif",
          "width": 800,
          "height": 30,
          "alt": "Shipping-notes-step4"
        }
      }
    ],
    "usage": [
      {
        "title": "Parameters",
        "points": [
          "OrderId: Identifier for the order to which the delivery note will be appended.",
          "AppendNotes: Text of the delivery note to be added to the specified order."
        ]
      },
      {
        "title": "Execution",
        "points": [
          "Configure the macro by providing the required parameters.",
          "Optionally, integrate the macro with the Rules Engine or schedule it for execution at specific intervals."
        ]
      },
      {
        "title": "Outcome",
        "points": [
          "When executed, the macro will automatically append the specified delivery note to the order identified by the provided OrderId.",
          "The appended delivery note will contain the text specified in the AppendNotes parameter.",
          "This streamlines the order fulfillment process by ensuring that relevant delivery information is included with each order."
        ]
      }
    ]
  },
  {
    "slug": "mark-order-process-shipping-label-printed",
    "name": "Mark Order Process Shipping Label Printed",
    "metaTitle": "Mark Order Process Shipping Label Printed",
    "metaDescription": "Automatically mark Linnworks orders as \"Shipping Label Printed\" with Rishvi Ltd's macro, for accurate status updates and faster order processing.",
    "installUrl": "https://apps.linnworks.net/Authorization/Authorize/be1691e4-ea45-4191-83c4-398f28ac3bff",
    "layout": "guide",
    "code": "RIS-SM-1016",
    "heading": "Mark Order Process Shipping Label Printed",
    "intro": [
      "The “MarkOrderProcessShippingLabel” macro automates the process of marking orders as “Shipping Label Printed” within the system. This macro is particularly useful in streamlining order processing workflows by indicating that shipping labels have been generated for specific orders."
    ],
    "setup": [
      "Go to Apps > Application Store > MarkOrderProcessShippingLabel > click Install and follow the on-screen instructions until the installation is complete.",
      "Configure the macro.",
      "Configure the rule in the Rules Engine screen."
    ],
    "images": [
      {
        "src": "/linnworks/macros/mark-order-process-shipping-label-printed/photo-1.webp",
        "width": 1200,
        "height": 857,
        "alt": "Shipping boxes next to a label printer"
      },
      {
        "src": "/linnworks/macros/mark-order-process-shipping-label-printed/photo-2.webp",
        "width": 1600,
        "height": 900,
        "alt": "Boxes and packaging ready for shipping labels"
      }
    ],
    "featuresLead": "Comprehensive functionality designed for efficiency and ease of use",
    "features": [
      {
        "title": "Parameter Input",
        "points": [
          "This macro does not require any input parameters."
        ]
      },
      {
        "title": "Rules Engine Integration",
        "points": [
          "Seamlessly integrates with the Rules Engine, allowing it to be invoked based on predefined conditions or scheduled intervals."
        ]
      },
      {
        "title": "Marking Orders",
        "points": [
          "Automatically marks orders as \"Shipping Label Printed\" to indicate that shipping labels have been generated for them."
        ]
      },
      {
        "title": "Workflow Optimization",
        "points": [
          "Facilitates the smooth flow of order processing by providing a clear indication that shipping labels are ready for fulfillment."
        ]
      },
      {
        "title": "Logging and Error Handling",
        "points": [
          "Implements logging mechanisms to record actions for transparency and facilitate troubleshooting in case of errors."
        ]
      }
    ],
    "configureLead": "Once the MarkOrderProcessShippingLabel app is installed:",
    "steps": [
      {
        "title": "Go to Apps > Macro Configuration and click + Add new configuration.",
        "image": {
          "src": "/linnworks/macros/mark-order-process-shipping-label-printed/step-1.webp",
          "width": 1874,
          "height": 505,
          "alt": "Mark Oder Step 1"
        }
      },
      {
        "title": "Select the Mark Order Process Shipping Label macro and click Create Configuration.",
        "image": {
          "src": "/linnworks/macros/mark-order-process-shipping-label-printed/step-2.webp",
          "width": 1024,
          "height": 337,
          "alt": "Mark-Order-step2"
        }
      },
      {
        "title": "In the Macro Configuration screen, specify the below details and click Save:",
        "image": {
          "src": "/linnworks/macros/mark-order-process-shipping-label-printed/step-3.webp",
          "width": 1024,
          "height": 541,
          "alt": "Mark-Order-step3"
        }
      },
      {
        "title": "Make sure to enable the macro to continue with the Rules Engine configuration.",
        "image": {
          "src": "/linnworks/macros/mark-order-process-shipping-label-printed/step-4.webp",
          "width": 1024,
          "height": 32,
          "alt": "Mark-Order-step4"
        }
      }
    ],
    "usage": [
      {
        "title": "Parameters",
        "points": [
          "This macro does not require any input parameters."
        ]
      },
      {
        "title": "Execution",
        "points": [
          "Execute the macro within the Rules Engine interface.",
          "Trigger the marking process manually or schedule it to run at specified intervals."
        ]
      },
      {
        "title": "Outcome",
        "points": [
          "Automatically marks orders as “Shipping Label Printed” within the system.",
          "Provides a clear indication to fulfillment staff that shipping labels are ready for orders, optimizing workflow efficiency.",
          "Offers confirmation upon completion of the marking process and delivers any pertinent status updates or notifications."
        ]
      }
    ]
  },
  {
    "slug": "auto-archive-inventory",
    "name": "Auto Archive Inventory",
    "metaTitle": "Auto Archive Inventory Linnworks Macro | Rishvi Ltd",
    "metaDescription": "Rishvi Ltd offers Auto Archive Inventory solutions to automate the process of archiving inactive or outdated inventory.",
    "installUrl": "https://apps.linnworks.net/Authorization/Authorize/be3847d3-2de4-4736-b959-ebaed2bd08d4",
    "layout": "guide",
    "code": "RIS-SM-1033",
    "heading": "Auto Archive Inventory",
    "intro": [
      "The “AutoArchiveInventory” macro automates the process of archiving inventory items within the system based on a specified suffix or prefix. This functionality helps streamline inventory management by automatically categorizing and organizing items for archival purposes."
    ],
    "setup": [
      "Go to Apps > Application Store > AutoArchiveInventory > click Install and follow the on-screen instructions until the installation is complete.",
      "Configure the macro.",
      "Configure the rule in the Rules Engine screen."
    ],
    "images": [
      {
        "src": "/linnworks/macros/auto-archive-inventory/photo-1.webp",
        "width": 1200,
        "height": 798,
        "alt": "Filing cabinet for archived records"
      },
      {
        "src": "/linnworks/macros/auto-archive-inventory/photo-2.webp",
        "width": 1280,
        "height": 667,
        "alt": "File folders arranged on a shelf"
      }
    ],
    "featuresLead": "Comprehensive functionality designed for efficiency and ease of use",
    "features": [
      {
        "title": "Parameter Input",
        "points": [
          "Suffix Or Prefix: Specifies whether the items to be archived should have a particular suffix or prefix in their names."
        ]
      },
      {
        "title": "Rules Engine Integration",
        "points": [
          "Seamlessly integrates with the Rules Engine, enabling it to be invoked based on predefined conditions or scheduled intervals."
        ]
      },
      {
        "title": "Inventory Archiving",
        "points": [
          "Automatically identifies inventory items that match the specified suffix or prefix.",
          "Archives these items to streamline inventory management and declutter the active inventory list."
        ]
      },
      {
        "title": "Logging and Error Handling",
        "points": [
          "Implements logging mechanisms to record actions for transparency and facilitate troubleshooting in case of errors."
        ]
      }
    ],
    "configureLead": "Once the AutoArchiveInventory app is installed:",
    "steps": [
      {
        "title": "Go to Apps > Macro Configuration and click + Add new configuration.",
        "image": {
          "src": "/linnworks/macros/auto-archive-inventory/step-1.avif",
          "width": 800,
          "height": 215,
          "alt": "Auto-Inventory-step1"
        }
      },
      {
        "title": "Select the AutoArchiveInventory macro and click Create Configuration.",
        "image": {
          "src": "/linnworks/macros/auto-archive-inventory/step-2.avif",
          "width": 800,
          "height": 391,
          "alt": "Auto-Inventory-step2"
        }
      },
      {
        "title": "In the Macro Configuration screen, specify the below details and click Save:",
        "image": {
          "src": "/linnworks/macros/auto-archive-inventory/step-3.webp",
          "width": 1235,
          "height": 787,
          "alt": "Auto-Inventory-step3"
        }
      },
      {
        "title": "Make sure to enable the macro to continue with the Rules Engine configuration.",
        "image": {
          "src": "/linnworks/macros/auto-archive-inventory/step-4.webp",
          "width": 1730,
          "height": 40,
          "alt": "Auto-Inventory-step4"
        }
      }
    ],
    "usage": [
      {
        "title": "Parameters",
        "points": [
          "suffixOrPrefix: Specifies whether the items to be archived should have a particular suffix or prefix in their names."
        ]
      },
      {
        "title": "Execution",
        "points": [
          "Execute the macro within the Rules Engine interface.",
          "Trigger the inventory archiving process manually or schedule it to run at specified intervals."
        ]
      },
      {
        "title": "Outcome",
        "points": [
          "Automatically archives inventory items based on the specified suffix or prefix, decluttering the active inventory list.",
          "Improves inventory management efficiency by organizing items for archival purposes.",
          "Provides confirmation upon completion of the archiving process and delivers any pertinent status updates or notifications."
        ]
      }
    ]
  },
  {
    "slug": "reduce-items-discount",
    "name": "Reduce Item's Discount",
    "metaTitle": "Reduce Item's Discount Linnworks Macro | Rishvi Ltd",
    "metaDescription": "Rishvi Ltd offers solutions to efficiently reduce item's discount, allowing for precise adjustments and better discount management.",
    "installUrl": "https://apps.linnworks.net/Authorization/Authorize/7f126d63-db22-4530-a25b-566c0b6d8a6f",
    "layout": "guide",
    "code": "RIS-SM-1015",
    "heading": "Reduce Item’s Discount",
    "intro": [
      "The “Reduce Item’s Discount” is a macro that runs as an action of the Rules Engine. This macro allows for the manual reduction of discounts by a specified value provided by the client. This macro facilitates the modification of discounts for items in the item line of order with a 100% discount applied."
    ],
    "setup": [
      "Go to Apps > Application Store > Reduce Item's Discount > click Install and follow the on-screen instructions until the installation is complete.",
      "Configure the macro.",
      "Configure the rule in the Rules Engine screen."
    ],
    "images": [
      {
        "src": "/linnworks/macros/reduce-items-discount/photo-1.webp",
        "width": 1500,
        "height": 998,
        "alt": "Sale discount for items"
      },
      {
        "src": "/linnworks/macros/reduce-items-discount/photo-2.webp",
        "width": 1200,
        "height": 800,
        "alt": "Sale and discount offers"
      }
    ],
    "featuresLead": "Comprehensive functionality designed for efficiency and ease of use",
    "features": [
      {
        "title": "Discount Application",
        "points": [
          "Iterates through specified orders and evaluates each order item’s value.",
          "Applies a discount to order items with a value of zero and a 100% discount already applied."
        ]
      },
      {
        "title": "Discount Calculation",
        "points": [
          "Calculates the discount value based on the provided discount percentage."
        ]
      },
      {
        "title": "Order Item Update",
        "points": [
          "Updates order items with the newly applied discounts to reflect the changes in pricing."
        ]
      }
    ],
    "configureLead": "Once the Reduce Item’s Discount app is installed:",
    "steps": [
      {
        "title": "Go to Apps > Macro Configuration and click + Add new configuration.",
        "image": {
          "src": "/linnworks/macros/reduce-items-discount/step-1.webp",
          "width": 1874,
          "height": 505,
          "alt": "Reduce-Discount-step1"
        }
      },
      {
        "title": "Select the Reduce Item’s Discount macro and click Create Configuration.",
        "image": {
          "src": "/linnworks/macros/reduce-items-discount/step-2.webp",
          "width": 1024,
          "height": 451,
          "alt": "Reduce-Discount-step2"
        }
      },
      {
        "title": "In the Macro Configuration screen, specify the below details and click Save:",
        "image": {
          "src": "/linnworks/macros/reduce-items-discount/step-3.webp",
          "width": 1242,
          "height": 791,
          "alt": "Reduce-Discount-step3"
        }
      },
      {
        "title": "Make sure to enable the macro to continue with the Rules Engine configuration.",
        "image": {
          "src": "/linnworks/macros/reduce-items-discount/step-4.webp",
          "width": 1773,
          "height": 100,
          "alt": "Reduce-Discount-step4"
        }
      }
    ],
    "usage": [
      {
        "title": "Input Parameters",
        "points": [
          "OrderIds: Array of order IDs to process.",
          "discountValue: The discount percentage to apply to order items with a value of zero."
        ]
      },
      {
        "title": "Execution",
        "points": [
          "Call the macro with the desired order IDs and discount value to initiate the discount application process."
        ]
      },
      {
        "title": "Outcome",
        "points": [
          "The macro evaluates each order and applies discounts to qualifying order items as specified by the provided parameters.",
          "Order items with a value of zero and a 100% discount applied are updated with the new discount value."
        ]
      }
    ]
  },
  {
    "slug": "ioss-note",
    "name": "IOSS Note",
    "metaTitle": "IOSS Note Linnworks Macro | Rishvi Ltd",
    "metaDescription": "Rishvi Ltd provides essential information and guidance on IOSS notes, helping businesses comply with IOSS regulations.",
    "installUrl": "https://apps.linnworks.net/Authorization/Authorize/99cd75e4-59c5-4ef9-86af-e225783d4b93",
    "layout": "guide",
    "code": "RIS-RM-1028",
    "heading": "IOSS Note",
    "intro": [
      "The IOSS Note macro is designed to streamline the process of adding notes to open orders based on the presence of specific extended properties related to IOSS (Import One Stop Shop). It checks whether an open order has an extended property associated with IOSS or containing a number. If the condition is met, the macro concatenates a note and saves it as a note for that order."
    ],
    "setup": [
      "Go to Apps > Application Store > IOSS Note > click Install and follow the on-screen instructions until the installation is complete.",
      "Configure the macro.",
      "Configure the rule in the Rules Engine screen."
    ],
    "images": [
      {
        "src": "/linnworks/macros/ioss-note/photo-1.webp",
        "width": 800,
        "height": 640,
        "alt": "IOSS Note 2"
      },
      {
        "src": "/linnworks/macros/ioss-note/photo-2.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Shipping containers stacked at a port for international orders"
      }
    ],
    "featuresLead": "Comprehensive functionality designed for efficiency and ease of use",
    "features": [
      {
        "title": "Parameter Input",
        "points": [
          "OrderIds: List of OrderIds for which the IOSS note needs to be checked and potentially added."
        ]
      },
      {
        "title": "Rules Engine Integration",
        "points": [
          "The macro operates within a rules engine environment, enabling scheduled checks or event-triggered actions based on specified criteria."
        ]
      },
      {
        "title": "Note Concatenation",
        "points": [
          "It scans each order in the provided list to check for the presence of an order extended property related to IOSS or containing a number.",
          "If such a property is found, the macro generates a note containing relevant information."
        ]
      },
      {
        "title": "Note Saving",
        "points": [
          "After creating the note, the macro saves it as a note for the corresponding order."
        ]
      },
      {
        "title": "Logging and Error Handling",
        "points": [
          "The macro includes logging mechanisms to track its actions and handle any errors encountered during the process."
        ]
      }
    ],
    "configureLead": "Once the IOSS Note app is installed:",
    "steps": [
      {
        "title": "Go to Apps > Macro Configuration and click + Add new configuration.",
        "image": {
          "src": "/linnworks/macros/ioss-note/step-1.webp",
          "width": 1024,
          "height": 276,
          "alt": "IOSS-Notes-step1"
        }
      },
      {
        "title": "Select the IOSS Note macro and click Create Configuration.",
        "image": {
          "src": "/linnworks/macros/ioss-note/step-2.webp",
          "width": 1024,
          "height": 413,
          "alt": "IOSS-Notes-step2"
        }
      },
      {
        "title": "In the Macro Configuration screen, specify the below details and click Save:",
        "image": {
          "src": "/linnworks/macros/ioss-note/step-3.webp",
          "width": 1024,
          "height": 647,
          "alt": "IOSS-Notes-step3"
        }
      },
      {
        "title": "Make sure to enable the macro to continue with the Rules Engine configuration.",
        "image": {
          "src": "/linnworks/macros/ioss-note/step-4.webp",
          "width": 1024,
          "height": 30,
          "alt": "IOSS-Notes-step4"
        }
      }
    ],
    "usage": [
      {
        "title": "Parameters",
        "points": [
          "OrderIds: List of OrderIds for which the presence of IOSS-related extended properties needs to be checked."
        ]
      },
      {
        "title": "Execution",
        "points": [
          "The macro is executed within a rules engine environment, either scheduled to run at specific intervals or triggered by predefined events.",
          "It takes the list of OrderIds as input and processes each order sequentially.",
          "For each order, it checks for the presence of IOSS-related extended properties and generates a note accordingly.",
          "The note is then saved for the corresponding order."
        ]
      },
      {
        "title": "Outcome",
        "points": [
          "Orders with relevant IOSS-related extended properties have notes appended to them, providing additional context or information for further processing.",
          "The macro enhances the efficiency of order management processes by automatically adding notes based on specific criteria, reducing manual effort and potential oversights."
        ]
      }
    ]
  },
  {
    "slug": "auto-file-manifest",
    "name": "Auto File Manifest",
    "metaTitle": "Auto File Manifest | Automated Manifest Solutions by Rishvi Ltd",
    "metaDescription": "Rishvi Ltd provides Auto File Manifest solutions to automate the process of filing shipment manifests, ensuring accuracy and efficiency.",
    "installUrl": "https://apps.linnworks.net/Authorization/Authorize/d2a7492c-56c8-410a-bb8c-e847576a5b3d",
    "layout": "guide",
    "code": "RIS-SM-2040",
    "heading": "Auto File Manifest",
    "intro": [
      "The “AutoFileManifest” macro automates the process of filing manifests for shipping accounts integrated with Linnworks. It enables seamless generation of manifests and facilitates email notifications with manifest attachments to designated recipients."
    ],
    "setup": [
      "Go to Apps > Application Store > AutoFileManifest > click Install and follow the on-screen instructions until the installation is complete.",
      "Configure the macro.",
      "Configure the rule in the Rules Engine screen."
    ],
    "images": [
      {
        "src": "/linnworks/macros/auto-file-manifest/photo-1.webp",
        "width": 1200,
        "height": 798,
        "alt": "Rows of labelled filing cabinets"
      },
      {
        "src": "/linnworks/macros/auto-file-manifest/photo-2.webp",
        "width": 1280,
        "height": 667,
        "alt": "Binders of filed documents"
      }
    ],
    "featuresLead": "Comprehensive functionality designed for efficiency and ease of use",
    "features": [
      {
        "title": "Manifest Filing",
        "points": [
          "Retrieves a list of shipping accounts from Linnworks.",
          "For each account, initiates the filing of a manifest via the Linnworks API.",
          "Monitors manifest status and ensures pending manifests are processed."
        ]
      },
      {
        "title": "Email Notification",
        "points": [
          "Generates a PDF label for each successfully filed manifest.",
          "Sends an email notification to the specified recipient containing the manifest PDF attachment.",
          "Handles errors gracefully and logs progress for monitoring purposes."
        ]
      }
    ],
    "configureLead": "Once the AutoFileManifest app is installed:",
    "steps": [
      {
        "title": "Go to Apps > Macro Configuration and click + Add new configuration.",
        "image": {
          "src": "/linnworks/macros/auto-file-manifest/step-1.webp",
          "width": 1874,
          "height": 505,
          "alt": "Auto-Manifest-step1"
        }
      },
      {
        "title": "Select the AutoFileManifest macro and click Create Configuration.",
        "image": {
          "src": "/linnworks/macros/auto-file-manifest/step-2.webp",
          "width": 1437,
          "height": 653,
          "alt": "Auto-Manifest-step2"
        }
      },
      {
        "title": "In the Macro Configuration screen, specify the below details and click Save:",
        "image": {
          "src": "/linnworks/macros/auto-file-manifest/step-3.webp",
          "width": 1221,
          "height": 737,
          "alt": "Auto-Manifest-step3"
        }
      },
      {
        "title": "Make sure to enable the macro to continue with the Rules Engine configuration.",
        "image": {
          "src": "/linnworks/macros/auto-file-manifest/step-4.webp",
          "width": 1756,
          "height": 53,
          "alt": "Auto-Manifest-step4"
        }
      }
    ],
    "usage": [
      {
        "title": "Parameters",
        "points": [
          "Vendor: Identifier for the shipping service provider.",
          "AccountId: Unique identifier for the shipping account within Linnworks.",
          "email: Email address of the recipient for notification."
        ]
      },
      {
        "title": "Execution",
        "points": [
          "Configuration",
          "Set up the email server details (ServerName, port, username, password, useSSL) within the code.",
          "Ensure the Linnworks API endpoint (https://eu-ext.linnworks.net/api/ShippingService/) is accessible and authorized.",
          "Scheduling",
          "Configure the macro to run on a predefined schedule using a rules engine or scheduling mechanism.",
          "Execution",
          "At the scheduled time, the macro automatically triggers the Execute method.",
          "The method fetches shipping account information from Linnworks.",
          "For each account, it attempts to file a manifest using the ApiPost method.",
          "Upon successful filing, it generates a PDF label for the manifest."
        ]
      },
      {
        "title": "Outcome",
        "points": [
          "The macro ensures timely filing of manifests for all configured shipping accounts.",
          "Email notifications are sent to the specified recipient, containing the manifest PDF attachments.",
          "Logs are maintained to track the progress and handle any errors encountered during execution."
        ]
      }
    ]
  },
  {
    "slug": "amazon-customisation",
    "name": "Amazon Customisation",
    "metaTitle": "Amazon Customisation Automation for Linnworks Orders | Rishvi Ltd",
    "metaDescription": "Automatically extract and sync Amazon customisation details into Linnworks order notes using Rishvi Ltd's automation macro.",
    "installUrl": "https://apps.linnworks.net/Authorization/Authorize/bf32c2dc-8d06-4c8a-aa55-ebe35d36263c",
    "layout": "feature",
    "heading": "Seamless Order Personalisation Automation with Amazon Customisation by Rishvi Ltd",
    "intro": [
      "At Rishvi Ltd, our certified Linnworks automation experts help you manage personalised Amazon orders effortlessly.",
      "Our Amazon Customisation Macro automatically fetches customisation details from Amazon XML, checks eligibility, extracts relevant data, and saves it to Linnworks order notes, ensuring your fulfilment team never misses a customer-specific instruction.",
      "With over a decade of Linnworks expertise, Rishvi Ltd enables ecommerce businesses to simplify complex order processing and deliver a precise, personalised experience."
    ],
    "images": [
      {
        "src": "/linnworks/macros/amazon-customisation/photo-1.webp",
        "width": 1000,
        "height": 1000,
        "alt": "Sketching a personalised product design"
      }
    ],
    "featuresHeading": "Key Functionalities Powered by Amazon Customisation Automation",
    "features": [
      {
        "title": "Order Validation",
        "points": [
          "Automatically checks incoming orders for Amazon channel origin and the presence of customisation fields."
        ]
      },
      {
        "title": "Customisation Extraction from XML",
        "points": [
          "Parses Amazon XML data to retrieve personalised text, options, or gift messages provided by the customer."
        ]
      },
      {
        "title": "Automation-Based Parsing",
        "points": [
          "Processes the extracted details using robust logic to convert XML into readable and usable information."
        ]
      },
      {
        "title": "Save to Linnworks Order Notes",
        "points": [
          "Automatically attaches the customisation details to the corresponding Linnworks order as internal notes, visible to fulfilment teams for packing or printing."
        ]
      }
    ],
    "benefitsHeading": "Why Choose Amazon Customisation Integration by Rishvi Ltd?",
    "benefits": [
      {
        "title": "Hands-Free Custom Order Handling",
        "points": [
          "No more manual checks or copy-pasting from Amazon, everything is fetched and stored automatically."
        ]
      },
      {
        "title": "Improved Fulfilment Accuracy",
        "points": [
          "Reduce miscommunication and errors in processing personalised items."
        ]
      },
      {
        "title": "Operational Efficiency",
        "points": [
          "Save time for your operations team by integrating automation where it matters most."
        ]
      },
      {
        "title": "Better Customer Satisfaction",
        "points": [
          "Deliver exactly what the customer expects, boosting brand loyalty and reducing returns."
        ]
      }
    ],
    "benefitsImage": {
      "src": "/linnworks/macros/amazon-customisation/benefits.webp",
      "width": 1200,
      "height": 986,
      "alt": "Personalising a product with an engraving tool"
    }
  },
  {
    "slug": "order-address-character-replacement",
    "name": "Order Address Character Replacement",
    "metaTitle": "Order Address Character Replacement Macro for Linnworks",
    "metaDescription": "Order Address Character Replacement automatically replaces unsupported characters in open order addresses in Linnworks to prevent label printing errors.",
    "installUrl": "https://apps.linnworks.net/Authorization/Authorize/60bc1015-ceef-41e2-9d82-870d62328abd",
    "layout": "feature",
    "heading": "Prevent Shipping Errors with Order Address Character Replacement Automation",
    "intro": [
      "At Rishvi Ltd, we’ve developed a smart automation macro for Linnworks that scans open orders and replaces unsupported characters in address lines with valid alternatives.",
      "This tool is essential for preventing label printing failures caused by special or non-standard characters, ensuring smooth despatch across all couriers and platforms.",
      "Customizable to your requirements, the macro allows you to define which characters to remove or replace, ensuring flexibility and control over your order data."
    ],
    "images": [
      {
        "src": "/linnworks/macros/order-address-character-replacement/photo-1.webp",
        "width": 1200,
        "height": 653,
        "alt": "Address label paperwork on a table"
      },
      {
        "src": "/linnworks/macros/order-address-character-replacement/photo-2.webp",
        "width": 1200,
        "height": 550,
        "alt": "Printed address on paper"
      }
    ],
    "featuresHeading": "Key Functionalities of the Address Character Replacement Macro",
    "features": [
      {
        "title": "Scan All Address Lines in Open Orders",
        "points": [
          "Automatically reviews address fields (Line 1, Line 2, City, Region, etc.) in all open orders within Linnworks."
        ]
      },
      {
        "title": "Prevents Label Printing Failures",
        "points": [
          "Avoid courier label generation issues by ensuring clean and valid address data before despatch."
        ]
      },
      {
        "title": "Replace or Remove Unsupported Characters",
        "points": [
          "Replaces predefined unsupported characters (e.g., ©, ®, ñ, /, &, etc.) with safe alphabetic equivalents or removes them altogether."
        ]
      },
      {
        "title": "Custom Character List by Parameter",
        "points": [
          "Easily manage the list of characters to target, add or remove based on marketplace or courier label standards."
        ]
      }
    ],
    "benefitsHeading": "Why Use Order Address Replacement by Rishvi Ltd?",
    "benefits": [
      {
        "title": "Reduces Fulfilment Delays",
        "points": [
          "Fixes potential address issues before they cause disruptions in the shipping process."
        ]
      },
      {
        "title": "Fully Customizable Logic",
        "points": [
          "You decide what gets replaced or removed, with parameters tailored to your shipping partner’s rules."
        ]
      },
      {
        "title": "Automation That Saves Time",
        "points": [
          "Eliminate the need to manually correct address formatting errors, let the macro handle it automatically."
        ]
      },
      {
        "title": "Better Shipping Success Rates",
        "points": [
          "Ensure more labels get printed correctly, especially for carriers with strict formatting requirements."
        ]
      }
    ],
    "benefitsImage": {
      "src": "/linnworks/macros/order-address-character-replacement/benefits.webp",
      "width": 1500,
      "height": 1000,
      "alt": "Parcel with an address label"
    }
  },
  {
    "slug": "hypership-ai",
    "name": "HyperShip AI",
    "metaTitle": "HyperShip AI: AI Shipping Automation | Rishvi Ltd",
    "metaDescription": "HyperShip AI optimises packaging for Linnworks: automated carrier selection, cost simulation and multi-parcel shipping to cut costs.",
    "installUrl": "https://apps.linnworks.net/Authorization/Authorize/9df65dbd-9ec2-4ba4-8175-558e7a1d04df",
    "layout": "guide",
    "heading": "HyperShip AI Packaging Optimisation for Linnworks",
    "intro": [
      "HyperShip AI is an intelligent packaging optimisation solution for Linnworks, powered by Rishvi AI. It automatically analyses each order to determine the most efficient and cost-effective way to package and ship it.",
      "The system retrieves SKU dimensions and weights, applies carrier-specific constraints, and calculates complete shipping costs including volumetric weight, fuel surcharges, oversize thresholds, and multi-parcel pricing. It simulates multiple packaging scenarios across configured carriers to identify the most suitable and compliant shipping option.",
      "Based on the optimised result, HyperShip AI can split orders into multiple parcels, apply packaging overrides where necessary, assign the best-fit carrier, and update Linnworks with relevant tracking notes all with minimal manual intervention.",
      "HyperShip AI helps reduce shipping costs, improve fulfilment accuracy, and automate carrier selection directly within Linnworks."
    ],
    "setup": [],
    "images": [
      {
        "src": "/linnworks/macros/hypership-ai/photo-1.webp",
        "width": 1200,
        "height": 800,
        "alt": "Warehouse shelving with many compartments"
      },
      {
        "src": "/linnworks/macros/hypership-ai/photo-2.webp",
        "width": 1200,
        "height": 800,
        "alt": "Scanning a product in a warehouse"
      }
    ],
    "featuresLead": "Comprehensive optimisation designed for automation, cost reduction, and fulfilment accuracy.",
    "features": [
      {
        "title": "Intelligent Packaging Optimisation",
        "points": [
          "Automatically analyses order items using SKU dimensions and weight to determine the most efficient packaging configuration."
        ]
      },
      {
        "title": "Carrier Constraint Application",
        "points": [
          "Applies carrier-specific rules including dimension limits, weight thresholds, volumetric calculations, and surcharge structures."
        ]
      },
      {
        "title": "Cost Simulation Engine",
        "points": [
          "Simulates multiple packaging scenarios across configured carriers to identify the most cost-effective shipping option."
        ]
      },
      {
        "title": "Multi-Parcel Order Handling",
        "points": [
          "Automatically splits orders into multiple parcels when required to maintain compliance and optimise cost."
        ]
      },
      {
        "title": "Best-Fit Carrier Assignment",
        "points": [
          "Selects and assigns the most suitable carrier based on optimisation results and configured rules."
        ]
      },
      {
        "title": "Linnworks Order Updates",
        "points": [
          "Updates orders with selected carrier details, packaging decisions, overrides, and tracking notes automatically."
        ]
      }
    ],
    "configureLead": "Once HyperShip AI is installed:",
    "steps": [
      {
        "title": "Access Macro Configuration",
        "text": "Go to Apps and open Macro Configuration to manage and create new HyperShip AI configurations.",
        "image": {
          "src": "/linnworks/macros/hypership-ai/step-1.webp",
          "width": 1343,
          "height": 349,
          "alt": "HyperShip AI step 1"
        }
      },
      {
        "title": "Create New Configuration",
        "text": "Click “Add New Configuration” and select HyperShip AI from the available applications.",
        "image": {
          "src": "/linnworks/macros/hypership-ai/step-2.webp",
          "width": 1021,
          "height": 171,
          "alt": "HyperShip AI step 2"
        }
      },
      {
        "title": "Configure Optimisation Settings",
        "text": "Enter carrier rules, cost parameters, packaging logic, and required configuration details.",
        "image": {
          "src": "/linnworks/macros/hypership-ai/step-3.webp",
          "width": 898,
          "height": 541,
          "alt": "HyperShip AI step 3"
        }
      },
      {
        "title": "Save and Enable",
        "text": "Save the configuration and enable it to activate automated packaging optimisation within Linnworks.",
        "image": {
          "src": "/linnworks/macros/hypership-ai/step-4.webp",
          "width": 1242,
          "height": 53,
          "alt": "HyperShip AI step 4"
        }
      }
    ],
    "usage": [
      {
        "title": "Input Parameters (In Sequential Order):",
        "points": [
          "HyperShip AI is triggered through the Linnworks Rules Engine to automatically analyse orders and determine the most cost-effective packaging and carrier selection."
        ]
      },
      {
        "title": "Execution",
        "points": [
          "Call the HyperShip AI macro through the Rules Engine with the required OrderIds to initiate the automated packaging optimisation and carrier selection process."
        ]
      },
      {
        "title": "Outcome",
        "points": [
          "The macro analyses each specified order using SKU dimensions and weight data, applies configured carrier constraints and cost parameters, determines the most efficient packaging configuration, assigns the optimal carrier, and updates the order in Linnworks with the final shipping details."
        ]
      }
    ]
  }
]
