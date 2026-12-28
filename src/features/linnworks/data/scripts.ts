import type { ScriptPageData } from '../linnworks.types'

/** The words and pictures of the pages under Custom Scripts, as on rishvi.co.uk. */
export const scriptPages: ScriptPageData[] = [
  {
    "slug": "order-invoice-printing-history",
    "name": "Order Invoice Printing History",
    "metaTitle": "Order Invoice Printing History",
    "metaDescription": "Rishvi Ltd provides a comprehensive overview of order invoice printing history, offering detailed records of all printed invoices.",
    "code": "RIS-SC-1001",
    "heading": "Order Invoice Printing History",
    "intro": [
      "This query retrieves information about orders where an invoice has been printed within a specific time range. It includes the order ID, history note, timestamp of the action, and the user."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the Order Invoice Printing History report in the Query type drop-down menu.",
      "Click the calendar icon to select From and To dates.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/order-invoice-printing-history/photo-1.webp",
        "width": 1248,
        "height": 832,
        "alt": "Order invoice paired with a timestamped print history log"
      },
      {
        "src": "/linnworks/custom-scripts/order-invoice-printing-history/photo-2.webp",
        "width": 1248,
        "height": 832,
        "alt": "SQL report table exporting order invoice history to a CSV file"
      }
    ],
    "values": [
      {
        "column": "nOrderId",
        "description": "The ID of the order."
      },
      {
        "column": "HistoryNote",
        "description": "Notes or comments associated with the order's history."
      },
      {
        "column": "DateStamp",
        "description": "Timestamp of the action (when the invoice was printed)."
      },
      {
        "column": "UpdatedBy",
        "description": "User who updated the order."
      }
    ],
    "parameters": [
      "@fromDate: Specifies the start date and time from which the query should retrieve data. The default value is '2022/11/07 00:00:00.000'.",
      "@toDate: Specifies the end date and time until which the query should retrieve data. The default value is '2022/11/07 18:00:00.000'."
    ],
    "summary": "This query fetches order details where an invoice has been printed between the specified start and end dates. It provides essential information such as the order ID, relevant notes, timestamp of the action, and the user responsible for updating the order. The data retrieved can be useful for tracking invoice printing activities within a given time frame."
  },
  {
    "slug": "sales-by-sub-source-channels",
    "name": "Sales By Sub Source Channels",
    "metaTitle": "Sales by Sub Source Channels",
    "metaDescription": "Rishvi Ltd provides detailed analysis of sales by sub source channels, offering insights into performance across different channels.",
    "code": "RIS-SC-1002",
    "heading": "Sales By Sub Source Channels",
    "intro": [
      "This query retrieves stock item information with their associated images and quantities for a specified date range. It pivots the data based on the sub-source of the items. The image URLs are constructed dynamically using the item’s image ID and a hash of the database name."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the Sales By Sub Source Channels report in the Query type drop-down menu.",
      "Click the calendar icon to select Start and End dates.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/sales-by-sub-source-channels/photo-1.webp",
        "width": 1000,
        "height": 500,
        "alt": "Sales dashboard showing results by channel"
      },
      {
        "src": "/linnworks/custom-scripts/sales-by-sub-source-channels/photo-2.webp",
        "width": 1200,
        "height": 792,
        "alt": "Sales analytics charts on a laptop screen"
      }
    ],
    "values": [
      {
        "column": "Image",
        "description": "URL of the stock item's image."
      },
      {
        "column": "Product Type",
        "description": "Type of the product."
      },
      {
        "column": "SKU",
        "description": "Stock Keeping Unit (SKU) of the item."
      },
      {
        "column": "Title",
        "description": "Title or name of the item."
      },
      {
        "column": "InStock",
        "description": "Quantity of the item in stock."
      },
      {
        "column": "[Subsource]",
        "description": "Quantities of the item for each sub-source."
      }
    ],
    "parameters": [
      "@startDate: Specifies the start date of the date range. The default value is ’01 Sep 2020′.",
      "@endDate: Specifies the end date of the date range. The default value is ’20 Sep 2020′."
    ],
    "summary": "This query retrieves detailed information about stock items including their images, product types, SKUs, titles, and quantities in stock within a specified date range. It dynamically constructs image URLs using a hash of the database name and the item’s image ID. The data is pivoted based on sub-sources, providing a comprehensive view of stock quantities across different sources."
  },
  {
    "slug": "channel-inventory-report-by-location",
    "name": "Channel Inventory Report by Location",
    "metaTitle": "Channel Inventory Report by Location",
    "metaDescription": "Rishvi Ltd's Channel Inventory Report by Location gives you precise data on how your inventory is distributed across locations.",
    "code": "RIS-SC-1004",
    "heading": "Channel Inventory Report by Location",
    "intro": [
      "This query retrieves inventory information for items based on specified parameters such as source, subsource, and location. It fetches data including Linnworks SKU, barcode number, channel SKU, channel title, channel reference ID, price, fulfillment network, and quantity."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the Channel Inventory Report by Location in the Query type drop-down menu.",
      "Select your subsource,Source,Name from the dropdown.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/channel-inventory-report-by-location/photo-1.webp",
        "width": 1600,
        "height": 1068,
        "alt": "Warehouse aisle with stock across locations"
      },
      {
        "src": "/linnworks/custom-scripts/channel-inventory-report-by-location/photo-2.webp",
        "width": 1200,
        "height": 900,
        "alt": "Large warehouse with rows of stocked shelves"
      }
    ],
    "values": [
      {
        "column": "LW SKU",
        "description": "The SKU of the item in Linnworks."
      },
      {
        "column": "Barcode Number",
        "description": "The barcode number associated with the item."
      },
      {
        "column": "Channel SKU",
        "description": "The SKU of the item on the channel."
      },
      {
        "column": "Channel Title",
        "description": "The title of the item on the channel."
      },
      {
        "column": "Channel Reference Id",
        "description": "The reference ID of the item on the channel."
      },
      {
        "column": "Price",
        "description": "The price of the item."
      },
      {
        "column": "Fulfillment Network",
        "description": "The fulfillment network of the item."
      },
      {
        "column": "Quantity",
        "description": "The quantity of the item in stock."
      }
    ],
    "parameters": [
      "@Subsource: The subsource parameter for filtering inventory items.",
      "@Source: The source parameter for filtering inventory items.",
      "@Name: The name parameter for filtering inventory items."
    ],
    "summary": "This query retrieves inventory information for items based on specified parameters such as source, subsource, and location. It fetches data including Linnworks SKU, barcode number, channel SKU, channel title, channel reference ID, price, fulfillment network, and quantity. The results are ordered by quantity in descending order."
  },
  {
    "slug": "multi-channel-price-comparison-description",
    "name": "Multi-Channel Price Comparison",
    "metaTitle": "Multi-Channel Price Comparison",
    "metaDescription": "Rishvi Ltd offers multi-channel price comparison services to analyze and compare prices across various sales channels.",
    "code": "RIS-SC-1005",
    "heading": "Multi-Channel Price Comparison",
    "intro": [
      "This query compares prices of products listed on different channels (Amazon, eBay, Etsy, and a website) for a given keyword. It determines which channel offers the cheapest price for each product and provides comments based on the price comparisons."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the Multi-Channel Price Comparison report in the Query type drop-down menu.",
      "Write your Amazon, eBay, Etsy, and Website links in the textbox.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/multi-channel-price-comparison-description/photo-1.webp",
        "width": 1200,
        "height": 900,
        "alt": "Comparing prices while shopping online"
      },
      {
        "src": "/linnworks/custom-scripts/multi-channel-price-comparison-description/photo-2.webp",
        "width": 1600,
        "height": 800,
        "alt": "Buy button on a keyboard"
      }
    ],
    "values": [
      {
        "column": "LWSKU",
        "description": "Stock Keeping Unit (SKU) from Linnworks."
      },
      {
        "column": "ItemTitle",
        "description": "Title of the item."
      },
      {
        "column": "BarcodeNumber",
        "description": "Barcode number of the item."
      },
      {
        "column": "Amazon1.Price",
        "description": "Price of the item on Amazon."
      },
      {
        "column": "Ebay1.Price",
        "description": "Price of the item on eBay."
      },
      {
        "column": "Website.Price",
        "description": "Price of the item on the website."
      },
      {
        "column": "Etsy1.Price",
        "description": "Price of the item on Etsy."
      },
      {
        "column": "Comments",
        "description": "Comment indicating the channel with the cheapest price for each item."
      }
    ],
    "parameters": [
      "@Amazon1: Specifies the sub-source for Amazon.",
      "@Ebay1: Specifies the sub-source for eBay.",
      "@Etsy1: Specifies the sub-source for Etsy.",
      "@keyWord: Allows partial trailing match for an SKU to search for specific products."
    ],
    "summary": "This query retrieves price information for products listed on different channels and compares them to determine the channel offering the cheapest price for each product. It allows searching for products based on a keyword and provides comments indicating which channel has the best price. The data can be useful for pricing strategy and competitive analysis across multiple sales channels."
  },
  {
    "slug": "stock-item-dimensions-and-packaging",
    "name": "Stock Item Dimensions and Packaging",
    "metaTitle": "Stock Item Dimensions and Packaging",
    "metaDescription": "Rishvi Ltd provides detailed information on stock item dimensions and packaging, ensuring accurate and efficient inventory management.",
    "code": "RIS-SC-1006",
    "heading": "Stock Item Dimensions and Packaging",
    "intro": [
      "This query retrieves information about stock items including their SKU, dimensions (depth, width, height), weight, packaging group name, and bin rack number. It filters out composite items and selects only active items from the default location."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the Amazon Channel Linking Report in the Query type drop-down menu.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/stock-item-dimensions-and-packaging/photo-1.webp",
        "width": 900,
        "height": 600,
        "alt": "Sealed cardboard box ready for packaging and shipping"
      },
      {
        "src": "/linnworks/custom-scripts/stock-item-dimensions-and-packaging/photo-2.webp",
        "width": 1500,
        "height": 1000,
        "alt": "Holding a packed box marked fragile"
      }
    ],
    "values": [
      {
        "column": "SKU",
        "description": "Stock Keeping Unit (SKU) of the item."
      },
      {
        "column": "DimDepth",
        "description": "Depth dimension of the item."
      },
      {
        "column": "DimWidth",
        "description": "Width dimension of the item."
      },
      {
        "column": "DimHeight",
        "description": "Height dimension of the item."
      },
      {
        "column": "Weight",
        "description": "Weight of the item."
      },
      {
        "column": "PackagingGroupName",
        "description": "Name of the packaging group."
      },
      {
        "column": "BinRackNumber",
        "description": "Bin rack number where the item is stored."
      }
    ],
    "parameters": [],
    "summary": "This query fetches details of stock items, including their dimensions, weight, packaging group name, and storage location. It excludes composite items and retrieves only active items from the default location. The data can be useful for inventory management and tracking stock item characteristics."
  },
  {
    "slug": "ebay-orders-with-item-details",
    "name": "Ebay Orders with Item Details",
    "metaTitle": "Ebay Orders with Item Details",
    "metaDescription": "Rishvi Ltd provides detailed reports on eBay orders with item details, offering comprehensive insights into your order data.",
    "code": "RIS-SC-1007",
    "heading": "Ebay Orders with Item Details",
    "intro": [
      "This query retrieves order details from the database for eBay transactions within a specified date range. It includes information such as order IDs, order dates, processed dates, buyer details, shipping information, line item details, and associated tags."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the Ebay Orders with Item Details Report in the Query type drop-down menu.",
      "Click the calendar icon to select From and To dates.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/ebay-orders-with-item-details/photo-1.webp",
        "width": 1211,
        "height": 885,
        "alt": "Checking marketplace orders and packages on a phone and laptop"
      }
    ],
    "values": [
      {
        "column": "Linnworks OrderId",
        "description": "Linnworks-specific order ID"
      },
      {
        "column": "Channel OrderId",
        "description": "Channel-specific order ID (e.g., eBay)"
      },
      {
        "column": "Ebay.SiteID",
        "description": "eBay site ID (if available in XML)"
      },
      {
        "column": "Ebay.ItemNumber",
        "description": "eBay item number (if available in XML)"
      },
      {
        "column": "Order Date",
        "description": "Date when the order was placed"
      },
      {
        "column": "Processed Date",
        "description": "Date when the order was processed"
      },
      {
        "column": "Source",
        "description": "Source of the order (e.g., eBay)"
      },
      {
        "column": "Subsource",
        "description": "Subsource of the order (e.g., eBay1)"
      },
      {
        "column": "Order Total",
        "description": "Total charge of the order"
      },
      {
        "column": "Tax",
        "description": "Tax amount applied to the order"
      },
      {
        "column": "Currency",
        "description": "Currency used for the order"
      },
      {
        "column": "Tax Rate",
        "description": "Tax rate applicable to the order"
      },
      {
        "column": "Full Name",
        "description": "Buyer's full name"
      },
      {
        "column": "Address Line 1",
        "description": "First line of the buyer's address"
      },
      {
        "column": "Address Line 2",
        "description": "Second line of the buyer's address"
      },
      {
        "column": "Address Line 3",
        "description": "Third line of the buyer's address"
      },
      {
        "column": "City",
        "description": "City of the buyer's address"
      },
      {
        "column": "Post Code",
        "description": "Postal code of the buyer's address"
      },
      {
        "column": "Region",
        "description": "Region of the buyer's address"
      },
      {
        "column": "Country",
        "description": "Country of the buyer's address"
      },
      {
        "column": "Contact Number",
        "description": "Buyer's contact number"
      },
      {
        "column": "Email Address",
        "description": "Buyer's email address"
      },
      {
        "column": "Buyer Id",
        "description": "Buyer's ID on the channel"
      },
      {
        "column": "Order Tag",
        "description": "Tag associated with the order (if any)"
      },
      {
        "column": "Shipping Carrier",
        "description": "Shipping carrier used for the order"
      },
      {
        "column": "Shipping Service",
        "description": "Shipping service used for the order"
      },
      {
        "column": "Tracking Number",
        "description": "Tracking number for the order shipment"
      },
      {
        "column": "Channel SKU",
        "description": "SKU associated with the order on the channel"
      },
      {
        "column": "Line Item SKU",
        "description": "SKU of the line item in the order"
      },
      {
        "column": "Line Item Title",
        "description": "Title of the line item in the order"
      },
      {
        "column": "Line Item Price",
        "description": "Price per unit of the line item"
      },
      {
        "column": "Postage Cost",
        "description": "Cost of postage for the order"
      },
      {
        "column": "Line Item Qty",
        "description": "Quantity of the line item ordered"
      },
      {
        "column": "Barcode",
        "description": "Barcode associated with the line item (if any)"
      },
      {
        "column": "Bin Rack",
        "description": "Bin rack number associated with the line item"
      }
    ],
    "parameters": [
      "@startDate: The start date of the order processing period.",
      "@endDate: The end date of the order processing period."
    ],
    "summary": "This SQL query retrieves comprehensive order details for eBay transactions within a specified date range, including order IDs, buyer information, shipping details, and line item specifics. It’s designed to provide a detailed overview of eBay orders processed within the given timeframe."
  },
  {
    "slug": "product-commodity-codes",
    "name": "Product Commodity Codes",
    "metaTitle": "Linnworks Product Commodity Codes Report | Rishvi Ltd",
    "metaDescription": "Rishvi Ltd provides comprehensive solutions for managing and classifying product commodity codes.",
    "code": "RIS-SC-1008",
    "heading": "Product Commodity Codes",
    "intro": [
      "This query retrieves the SKU (ItemNumber) and Commodity Code for stock items that match certain criteria. It joins the StockItem table with the Stockitem_ExtendedProperties table to retrieve the Commodity Code associated with each stock item."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the Product Commodity Codes Report in the Query type drop-down menu.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/product-commodity-codes/photo-1.webp",
        "width": 1600,
        "height": 900,
        "alt": "Stacked shipping containers for international trade"
      },
      {
        "src": "/linnworks/custom-scripts/product-commodity-codes/photo-2.webp",
        "width": 2560,
        "height": 1707,
        "alt": "Product Commodity Codes"
      }
    ],
    "values": [
      {
        "column": "SKU",
        "description": "The SKU / Item Number of the stock item."
      },
      {
        "column": "CommodityCode",
        "description": "The commodity code associated with the stock item."
      }
    ],
    "parameters": [],
    "summary": "This query selects the ItemNumber (SKU) and CommodityCode from the StockItem table, joined with the Stockitem_ExtendedProperties table to fetch the Commodity Code. It filters the results to include only active and non-archived items with SKU starting with ‘BL-‘ and having a non-null Commodity Code."
  },
  {
    "slug": "active-fba-inventory-analysis",
    "name": "Active FBA Inventory Analysis",
    "metaTitle": "Active FBA Inventory Analysis",
    "metaDescription": "Rishvi Ltd offers Active FBA Inventory Analysis to optimize fulfillment inventory management.",
    "code": "RIS-SC-1009",
    "heading": "Active FBA Inventory Analysis",
    "intro": [
      "This query retrieves information about Amazon SKUs from a stock channel, specifically targeting ASINs and various Prime-related attributes. It checks for FBA status and the presence of different Prime templates (Nationwide Prime, SFP Small and Light, and Custom Orders, Prime). Additionally, it fetches the price from the ‘download’ schema based on the provided source and subsource parameters."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the Active FBA Inventory Analysis Report in the Query type drop-down menu.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/active-fba-inventory-analysis/photo-1.webp",
        "width": 1280,
        "height": 720,
        "alt": "Fulfilment warehouse with boxes and pallets"
      },
      {
        "src": "/linnworks/custom-scripts/active-fba-inventory-analysis/photo-2.webp",
        "width": 1240,
        "height": 822,
        "alt": "Cardboard boxes stored on warehouse racks"
      }
    ],
    "values": [
      {
        "column": "Amazon.SKU",
        "description": "Amazon SKU (ChannelSKU) of the item."
      },
      {
        "column": "ASIN",
        "description": "ASIN associated with the item."
      },
      {
        "column": "FBA ASIN",
        "description": "Indicates whether the item is fulfilled by Amazon (FBA)."
      },
      {
        "column": "Nationwide Prime",
        "description": "Indicates whether the item is under the 'Nationwide Prime' template."
      },
      {
        "column": "SFP Small and Light",
        "description": "Indicates whether the item is under the 'SFP Small and Light' template."
      },
      {
        "column": "Custom Orders - Prime",
        "description": "Indicates whether the item is under the 'Custom Orders - Prime' template."
      },
      {
        "column": "Amazon.Price",
        "description": "Amazon.Price"
      }
    ],
    "parameters": [
      "Source: The source of the items (e.g., ‘Amazon’).",
      "Subsource: The subsource of the items (e.g., ‘Trimming Shop’).",
      "PrimeTemplate1: The name of the first Prime template.",
      "PrimeTemplate2: The name of the second Prime template.",
      "PrimeTemplate3: The name of the third Prime template."
    ],
    "summary": "This query fetches Amazon SKUs from a stock channel, extracting ASINs and various Prime-related attributes. It specifically checks for FBA status and the presence of different Prime templates (Nationwide Prime, SFP Small and Light, and Custom Orders, Prime). Additionally, it retrieves the price of the items from the ‘download’ schema based on the provided source and subsource parameters. The final result includes only items that are FBA ASINs and fall under at least one of the specified Prime templates, ordered by Amazon SKU."
  },
  {
    "slug": "sales-analysis-of-processed-orders",
    "name": "Sales Analysis of Processed Orders",
    "metaTitle": "Sales Analysis of Processed Orders",
    "metaDescription": "Rishvi Ltd provides in-depth sales analysis of processed orders, offering detailed insights into sales performance and order processing.",
    "code": "RIS-SC-1010",
    "heading": "Sales Analysis of Processed Orders",
    "intro": [
      "This query retrieves data related to stock items including their category, SKU, current and minimum levels, units sold, orders, total sales, and bin rack number. It calculates the minimum level as half of the total units sold in the last 6 months. The data is filtered based on certain conditions such as order processing date, composite parent row ID, property name, and company name exclusion."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the Sales Analysis of Processed Orders Report in the Query type drop-down menu.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/sales-analysis-of-processed-orders/photo-1.webp",
        "width": 1600,
        "height": 900,
        "alt": "Analysing business charts beside a laptop"
      },
      {
        "src": "/linnworks/custom-scripts/sales-analysis-of-processed-orders/photo-2.webp",
        "width": 1200,
        "height": 628,
        "alt": "Stack of processed order documents"
      }
    ],
    "values": [
      {
        "column": "RN",
        "description": "Row number within each category ordered by total units sold in descending order."
      },
      {
        "column": "pCategory",
        "description": "Category of the stock item."
      },
      {
        "column": "SKU",
        "description": "Stock Keeping Unit (SKU) of the item."
      },
      {
        "column": "Current Level",
        "description": "Current stock level of the item."
      },
      {
        "column": "Minimum Level",
        "description": "Minimum stock level calculated as half of the total units sold in the last 6 months."
      },
      {
        "column": "Units Sold in last 6 months",
        "description": "Total units sold in the last 6 months."
      },
      {
        "column": "Orders in last 6 months",
        "description": "Count of orders containing the item in the last 6 months."
      },
      {
        "column": "Total Sales in 6 months",
        "description": "Total sales revenue generated by the item in the last 6 months."
      },
      {
        "column": "BinRackNumber",
        "description": "Bin rack number associated with the item."
      }
    ],
    "parameters": [],
    "summary": "This query aggregates information about stock items including their category, SKU, current and minimum levels, units sold, orders, total sales, and bin rack number. It calculates the minimum level as half of the total units sold in the last 6 months. The data is filtered based on specific conditions such as the processing date of orders, absence of composite parent row ID, property name (‘pCategory’), and exclusion of certain company names (e.g., ‘Amazon Fulfillment Center’). The result set is grouped by SKU, current level, category, and bin rack number."
  },
  {
    "slug": "channel-inventory-aggregation-by-source-and-subsources",
    "name": "Channel Inventory Aggregation by Source and Subsources",
    "metaTitle": "Channel Inventory Aggregation by Source and Subsources",
    "metaDescription": "Discover Rishvi Ltd's channel inventory aggregation services, designed to unify and analyze inventory data from multiple sources and subsources.",
    "code": "RIS-SC-1012",
    "heading": "Channel Inventory Aggregation by Source and Subsources",
    "intro": [
      "This query retrieves data from the Stock_ChannelList table, including information about linked SKUs, channel titles, listing IDs, and corresponding SKUs from the StockItem table. It allows filtering by source and subsource parameters."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the Channel Inventory Aggregation by Source and Subsources Report in the Query type drop-down menu.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/channel-inventory-aggregation-by-source-and-subsources/photo-1.webp",
        "width": 1200,
        "height": 630,
        "alt": "Warehouse stock on pallets across locations"
      },
      {
        "src": "/linnworks/custom-scripts/channel-inventory-aggregation-by-source-and-subsources/photo-2.webp",
        "width": 1600,
        "height": 1022,
        "alt": "Team walking through a busy warehouse aisle"
      }
    ],
    "values": [
      {
        "column": "Linked SKU Custom Label",
        "description": "Custom label associated with the linked SKU."
      },
      {
        "column": "Channel Title",
        "description": "Title of the item on the channel."
      },
      {
        "column": "Listing Id",
        "description": "ID of the listing on the channel."
      },
      {
        "column": "SKU",
        "description": "Stock Keeping Unit (SKU) of the item."
      },
      {
        "column": "Source",
        "description": "Source of the item (e.g., 'AMAZON')."
      },
      {
        "column": "Subsource",
        "description": "Subsource of the item (e.g., 'Trimming Shop', 'Wedding Decor - UK')."
      },
      {
        "column": "rownum",
        "description": "Row number within the result set."
      }
    ],
    "parameters": [
      "@Source: The source parameter for filtering inventory items.",
      "@SubSource1: The first subsource parameter for filtering inventory items.",
      "@SubSource2: The second subsource parameter for filtering inventory items."
    ],
    "summary": "This query retrieves data from the Stock_ChannelList table, including information about linked SKUs, channel titles, listing IDs, and corresponding SKUs from the StockItem table. It allows filtering by source and subsource parameters, and the result set is grouped by source, subsource, SKU, linked SKU custom label, channel title, listing ID, and row number."
  },
  {
    "slug": "ebay-channel-linking-report",
    "name": "Ebay Channel Linking Report",
    "metaTitle": "Ebay Channel Linking Report",
    "metaDescription": "Rishvi Ltd provides comprehensive eBay channel linking reports, offering detailed insights into your eBay integration and channel connections.",
    "code": "RIS-SC-1013",
    "heading": "Ebay Channel Linking Report",
    "intro": [
      "This query retrieves data related to stock items from the Stock_ChannelList table for two different subsources (‘Etsy-TS’ and ‘Etsy-WD’). It selects information such as the linked SKU custom label, channel title, listing ID, SKU, source, and subsource. The data is filtered based on specific conditions related to the source and subsource fields."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the Ebay Channel Linking Report in the Query type drop-down menu.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/ebay-channel-linking-report/photo-1.webp",
        "width": 1000,
        "height": 1000,
        "alt": "Browsing an online marketplace on a phone"
      }
    ],
    "values": [
      {
        "column": "Linked SKU Custom Label",
        "description": "Custom label associated with the linked SKU."
      },
      {
        "column": "Channel Title",
        "description": "Title of the item on the channel."
      },
      {
        "column": "Listing Id",
        "description": "ID of the listing on the channel."
      },
      {
        "column": "SKU",
        "description": "Stock Keeping Unit (SKU) of the item."
      },
      {
        "column": "Source",
        "description": "Source of the item (always 'ETSY' in this case)."
      },
      {
        "column": "Subsource",
        "description": "Subsource of the item (e.g., 'Etsy-TS', 'Etsy-WD')."
      },
      {
        "column": "rownum",
        "description": "Row number within the result set."
      }
    ],
    "parameters": [
      "@startDate: The start date of the order processing period.",
      "@endDate: The end date of the order processing period."
    ],
    "summary": "This query fetches data from the Stock_ChannelList table for subsources ‘Etsy-TS’ and ‘Etsy-WD’, including information about linked SKU custom labels, channel titles, listing IDs, SKUs, sources, and subsources. The result set is combined using UNION ALL to include data for both subsources. Each row in the result set is assigned a row number ordered by NULL, effectively giving an arbitrary order."
  },
  {
    "slug": "channel-linking-report",
    "name": "Channel Linking Report",
    "metaTitle": "Linnworks Channel Linking Report | Rishvi Ltd",
    "metaDescription": "Discover Rishvi Ltd's channel linking reports, designed to give you a clear view of how your sales channels are linked and interact.",
    "code": "RIS-SC-1015",
    "heading": "Channel Linking Report",
    "intro": [
      "This query retrieves data related to stock items from the Stock_ChannelList table for two different sources (‘CDISCOUNT’ and ‘MAGENTO’) and their respective subsources. It selects information such as the linked SKU custom label, channel title, listing ID, SKU, source, and subsource. The data is filtered based on specific conditions related to the source and subsource fields."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the Channel Linking Report in the Query type drop-down menu.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/channel-linking-report/photo-1.webp",
        "width": 1000,
        "height": 563,
        "alt": "Channel Linking Report 2"
      },
      {
        "src": "/linnworks/custom-scripts/channel-linking-report/photo-2.webp",
        "width": 1132,
        "height": 750,
        "alt": "Report chart on a laptop screen"
      }
    ],
    "values": [
      {
        "column": "Linked SKU Custom Label",
        "description": "Custom label associated with the linked SKU."
      },
      {
        "column": "Channel Title",
        "description": "Title of the item on the channel."
      },
      {
        "column": "Listing Id",
        "description": "ID of the listing on the channel."
      },
      {
        "column": "SKU",
        "description": "Stock Keeping Unit (SKU) of the item."
      },
      {
        "column": "Source",
        "description": "Source of the item (e.g., 'CDISCOUNT', 'MAGENTO')."
      },
      {
        "column": "Subsource",
        "description": "Subsource of the item."
      },
      {
        "column": "rownum",
        "description": "Row number within the result set."
      }
    ],
    "parameters": [],
    "summary": "This query fetches data from the Stock_ChannelList table for sources ‘CDISCOUNT’ and ‘MAGENTO’, including information about linked SKU custom labels, channel titles, listing IDs, SKUs, sources, and subsources. The result set is combined using UNION ALL to include data for both sources and their respective subsources. Each row in the result set is assigned a row number ordered by NULL, effectively giving an arbitrary order."
  },
  {
    "slug": "sku-details-size-colour-and-quantity",
    "name": "SKU Details: Size, Colour, and Quantity",
    "metaTitle": "SKU Details: Size, Colour, and Quantity",
    "metaDescription": "Rishvi Ltd offers detailed SKU Details including size, colour, and quantity.",
    "code": "RIS-SC-1016",
    "heading": "SKU Details: Size, Colour, and Quantity",
    "intro": [
      "This query retrieves information about stock items from the StockItem table based on a search parameter for the item number (SKU). It selects columns such as SKU, item title, size, color, and pack/quantity. The query also joins with the Stockitem_ExtendedProperties table to fetch additional properties like size, color, and pack/quantity based on their respective property names."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the SKU Details: Size, Colour, and Quantity Report in the Query type drop-down menu.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/sku-details-size-colour-and-quantity/photo-1.webp",
        "width": 1200,
        "height": 857,
        "alt": "Boxed stock on warehouse shelving"
      }
    ],
    "values": [
      {
        "column": "SKU",
        "description": "Stock Keeping Unit (SKU) of the item."
      },
      {
        "column": "ItemTitle",
        "description": "Title of the item."
      },
      {
        "column": "Size",
        "description": "Size of the item (if available)."
      },
      {
        "column": "Colour",
        "description": "Color of the item (if available)."
      },
      {
        "column": "Pack/Qty",
        "description": "Pack or quantity information of the item (if available)."
      }
    ],
    "parameters": [
      "@search: A search parameter used to filter stock items based on their item number (SKU). It is expected to be provided as a string with wildcard characters (%)."
    ],
    "summary": "This query fetches data from the StockItem table for items matching a provided search parameter for the item number (SKU). It retrieves additional information such as item title, size, color, and pack/quantity by joining with the Stockitem_ExtendedProperties table based on their respective property names. The results are filtered to exclude logically deleted and archived items and are sorted by SKU."
  },
  {
    "slug": "fba-shipment-task-details",
    "name": "FBA Shipment Task Details",
    "metaTitle": "FBA Shipment Task Details",
    "metaDescription": "Rishvi Ltd offers detailed reports on FBA shipment task details, providing comprehensive insights into your shipment processes.",
    "code": "RIS-SC-1017",
    "heading": "FBA Shipment Task Details",
    "intro": [
      "This query retrieves information related to warehouse transfers. It includes details such as transfer name, due date, followers, assignee, and subtasks associated with a specific transfer ID."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the FBA Shipment Task Details Report in the Query type drop-down menu.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/fba-shipment-task-details/photo-1.webp",
        "width": 1200,
        "height": 750,
        "alt": "Shipment metrics on a laptop"
      },
      {
        "src": "/linnworks/custom-scripts/fba-shipment-task-details/photo-2.webp",
        "width": 1200,
        "height": 600,
        "alt": "Carrying a stack of boxes for a shipment"
      }
    ],
    "values": [
      {
        "column": "Name",
        "description": "Name of the transfer or subtask"
      },
      {
        "column": "Due Date",
        "description": "Due date of the transfer or subtask"
      },
      {
        "column": "Followers",
        "description": "Email addresses of followers for the transfer"
      },
      {
        "column": "Assignee",
        "description": "Email address of the assignee responsible"
      },
      {
        "column": "Subtask Of",
        "description": "Parent transfer ID for subtasks"
      }
    ],
    "parameters": [
      "@transferId: Unique identifier for the warehouse transfer.",
      "@followers: Email addresses of followers for the warehouse transfer.",
      "@assignee: Email address of the assignee responsible for the warehouse transfer."
    ],
    "summary": "This SQL query retrieves detailed information about a warehouse transfer specified by the transfer ID. It includes the transfer name, due date, followers, assignee, and subtasks associated with the transfer. The query provides a comprehensive overview of the transfer and its related tasks."
  },
  {
    "slug": "inventory-sales-analysis-by-category",
    "name": "Inventory Sales Analysis by Category",
    "metaTitle": "Inventory Sales Analysis by Category",
    "metaDescription": "Rishvi Ltd provides detailed inventory sales analysis by category, offering insights into sales performance across different inventory categories.",
    "code": "RIS-SC-1019",
    "heading": "Inventory Sales Analysis by Category",
    "intro": [
      "This query retrieves data related to stock items, including their category, SKU, current and minimum levels, units sold, orders, and total sales within the last 6 months. It utilizes various tables such as StockItem, OrderItem, Order, StockItem_ExtendedProperties, StockLevel, and StockLocation."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Inventory Sales Analysis by Category Report in the Query type drop-down menu.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/inventory-sales-analysis-by-category/photo-1.webp",
        "width": 1600,
        "height": 1022,
        "alt": "Team walking through a busy warehouse aisle"
      },
      {
        "src": "/linnworks/custom-scripts/inventory-sales-analysis-by-category/photo-2.webp",
        "width": 1600,
        "height": 900,
        "alt": "Analysing business charts beside a laptop"
      }
    ],
    "values": [
      {
        "column": "RN",
        "description": "Row number over partition by PropertyValue ordered by sum of Quantity sold descending"
      },
      {
        "column": "pCategory",
        "description": "Category of the stock item"
      },
      {
        "column": "SKU",
        "description": "Stock Keeping Unit (SKU) of the item"
      },
      {
        "column": "Current Level",
        "description": "Current level of the stock item in the default location"
      },
      {
        "column": "Minimum Level",
        "description": "Minimum level of the stock item (half of units sold in the last 6 months)"
      },
      {
        "column": "Units Sold in last 6 months",
        "description": "Total units sold for the item in the last 6 months"
      },
      {
        "column": "Orders in last 6 months",
        "description": "Number of orders containing the item in the last 6 months"
      },
      {
        "column": "Total Sales in 6 months",
        "description": "Total sales value for the item in the last 6 months"
      }
    ],
    "parameters": [],
    "summary": "This SQL query provides insights into stock item performance, including its category, SKU, current and minimum levels, units sold, orders, and total sales within the last 6 months. It calculates minimum level as half of the units sold in the last 6 months and retrieves data from various related tables. The query is designed to offer comprehensive analysis of stock item activity over a specified period."
  },
  {
    "slug": "skus-with-invalid-bin-rack-in-aisle",
    "name": "SKUs with Invalid Bin Rack in Aisle",
    "metaTitle": "SKUs with Invalid Bin Rack in Aisle",
    "metaDescription": "Rishvi Ltd provides solutions for managing SKUs with invalid bin racks in aisles.",
    "code": "RIS-SC-1020",
    "heading": "SKUs with Invalid Bin Rack in Aisle",
    "intro": [
      "This query retrieves the SKU (Stock Keeping Unit) and corresponding Bin Rack numbers for stock items stored in the inventory. It filters out items with Bin Rack numbers containing ‘A’ but not exactly four characters in length. Additionally, it excludes items that contain composites, are archived, or have been logically deleted."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the SKUs with Invalid Bin Rack in Aisle Report in the Query type drop-down menu.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/skus-with-invalid-bin-rack-in-aisle/photo-1.webp",
        "width": 1200,
        "height": 900,
        "alt": "Shelves of labelled storage bins"
      },
      {
        "src": "/linnworks/custom-scripts/skus-with-invalid-bin-rack-in-aisle/photo-2.webp",
        "width": 1144,
        "height": 763,
        "alt": "Warehouse shelving units with boxes in labelled bins"
      }
    ],
    "values": [
      {
        "column": "SKU",
        "description": "Stock Keeping Unit (SKU) of the item"
      },
      {
        "column": "BinRack",
        "description": "Bin Rack number associated with the item"
      }
    ],
    "parameters": [],
    "summary": "This SQL query extracts SKU and Bin Rack number data for stock items from the database. It filters out items based on specific criteria such as Bin Rack number pattern, composite item status, archival status, and logical deletion. The query is designed to provide relevant information about stock items and their storage locations within the inventory."
  },
  {
    "slug": "retrieve-linked-skus-and-replace",
    "name": "Retrieve Linked SKUs and Replace",
    "metaTitle": "Retrieve Linked SKUs and Replace",
    "metaDescription": "Rishvi Ltd offers advanced solutions for Retrieve Linked SKUs and Replace.",
    "code": "RIS-SC-1021",
    "heading": "Retrieve Linked SKUs and Replace",
    "intro": [
      "This query retrieves information about stock items, including their old SKU, linked SKU custom label, source, sub-source, and channel reference ID. It also modifies the SKU by replacing ‘CORG’ with ‘ORG’ in the SKU column for items with an ItemNumber starting with ‘oz-sh-corg%’."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the Retrieve Linked SKUs and Replace Report in the Query type drop-down menu.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/retrieve-linked-skus-and-replace/photo-1.webp",
        "width": 1280,
        "height": 720,
        "alt": "Pile of boxed orders ready for fulfilment"
      },
      {
        "src": "/linnworks/custom-scripts/retrieve-linked-skus-and-replace/photo-2.webp",
        "width": 1080,
        "height": 720,
        "alt": "Stock items in warehouse boxes"
      }
    ],
    "values": [
      {
        "column": "Old SKU",
        "description": "Original Stock Keeping Unit (SKU)"
      },
      {
        "column": "Linked SKU Custom Label",
        "description": "Custom label linked to the SKU"
      },
      {
        "column": "Source",
        "description": "Source of the stock item"
      },
      {
        "column": "SubSource",
        "description": "Sub-source of the stock item"
      },
      {
        "column": "ChannelReferenceId",
        "description": "Reference ID associated with the channel"
      },
      {
        "column": "SKU",
        "description": "Modified Stock Keeping Unit (SKU)"
      }
    ],
    "parameters": [],
    "summary": "This SQL query retrieves information about stock items and their linked custom labels from the database. It also performs a transformation on the SKU by replacing ‘CORG’ with ‘ORG’ for items with a specific ItemNumber pattern. The query is designed to provide insights into stock items and their associated data, facilitating inventory management and tracking."
  },
  {
    "slug": "retrieve-linked-channel-skus",
    "name": "Retrieve Linked Channel SKUs",
    "metaTitle": "Retrieve Linked Channel SKUs",
    "metaDescription": "Rishvi Ltd provides solutions for retrieve linked channel SKUs, streamlining your SKU management across various sales channels.",
    "code": "RIS-SC-1023",
    "heading": "Retrieve Linked Channel SKUs",
    "intro": [
      "This query retrieves information about stock items based on a specified SKU prefix. It selects the SKU, linked SKU custom label, source, and sub-source from the StockItem table, while also generating a new SKU by replacing ‘LLC’ with ‘LLCPRP’ in the ItemNumber column. The search criteria limit results to items with an ItemNumber starting with ‘DB-RBN’ followed by ‘LLC-‘."
    ],
    "stepsHeading": "How to generate the report: a step-by-step guide",
    "steps": [
      "Select the Retrieve Linked Channel SKUs Report in the Query type drop-down menu.",
      "Click the Generate Report button.",
      "Select the Time Zone and click the Download (CSV file) button when downloading the report."
    ],
    "images": [
      {
        "src": "/linnworks/custom-scripts/retrieve-linked-channel-skus/photo-1.webp",
        "width": 1144,
        "height": 763,
        "alt": "Scanning a product barcode on a box"
      },
      {
        "src": "/linnworks/custom-scripts/retrieve-linked-channel-skus/photo-2.webp",
        "width": 1200,
        "height": 672,
        "alt": "Checking stock boxes in a warehouse"
      }
    ],
    "values": [
      {
        "column": "SKU",
        "description": "Stock Keeping Unit (SKU)"
      },
      {
        "column": "Linked SKU Custom Label",
        "description": "Custom label linked to the SKU"
      },
      {
        "column": "Source",
        "description": "Source of the stock item"
      },
      {
        "column": "SubSource",
        "description": "Sub-source of the stock item"
      },
      {
        "column": "New SKU",
        "description": "Modified Stock Keeping Unit (SKU)"
      }
    ],
    "parameters": [
      "@SKU: The SKU prefix used as a filter criterion."
    ],
    "summary": "This SQL query retrieves information about stock items with a specific SKU prefix from the database. It generates a new SKU by replacing ‘LLC’ with ‘LLCPRP’ in the ItemNumber column, facilitating data manipulation or updates. The query is designed to provide relevant details about stock items and their associated data, aiding in inventory management tasks."
  }
]
