import { pageHref, routes } from '@/shared/config/routes'
import { site } from '@/shared/config/site'
import type { Stat } from '@/shared/config/stats'
import type { Feature, Picture, Topic } from '../linnworks.types'

const picture = (name: string, width: number, height: number, alt: string): Picture => ({
  src: `/linnworks/ai/${name}.webp`,
  width,
  height,
  alt,
})
const card = (title: string, text: string): Feature => ({ title, points: [text] })
const facts = (...list: [number, string][]): Stat[] => {
  const icons = ['projects', 'specialists', 'solutions'] as const
  return list.map(([value, label], i) => ({ value, label, suffix: '', icon: icons[i] }))
}
const booking = `${site.url}/booking/` as const

const team = picture('team-laptops', 1200, 801, 'Team working together on laptops')
const office = picture('team-office', 1080, 720, 'Team collaborating in a modern office')
const closingImage: Picture = {
  src: '/linnworks/efficiency-audit/team.webp',
  width: 1000,
  height: 1000,
  alt: 'Team joining hands to celebrate success',
}

/** As on rishvi.co.uk/linnworks/hyperstock-ai-hai/ */
export const hai = {
  slug: 'hyperstock-ai-hai',
  name: 'Hyperstock AI (HAI)',
  metaTitle: 'Hyperstock AI (HAI)',
  metaDescription:
    'Ask your Linnworks data in plain English. Hyperstock AI answers stock, order, sales, purchasing and returns questions in seconds.',
  intro: {
    kicker: 'Hyperstock AI (HAI)',
    heading: 'Hyperstock AI (HAI) by Rishvi, Linnworks Certified Partner',
    paragraphs: [
      'Ask your Linnworks data a question in plain English and get an operational answer in seconds. Hyperstock AI checks stock, orders, sales, purchase orders, suppliers, warehouses and returns for you, then explains what it found.',
    ],
    action: { label: 'Book a Hyperstock AI demo', href: booking },
    images: [picture('assistant-bar', 1200, 862, 'AI assistant search bar on a laptop screen')],
  },
  facts: facts([31, 'Read Tools Available'], [6, 'Operational Areas Covered'], [33, 'Linnworks MCP tools']),
  problem: {
    kicker: 'Problem and solution',
    heading: 'Stop hunting for the right report. Ask the question instead.',
    lead: [
      'Linnworks already holds the truth about your inventory, orders and channels. The hard part is getting to it: the right screen, the right filter, the right export, then a spreadsheet to join it all together.',
      'Hyperstock AI sits on top of your Linnworks account and does that legwork. You ask the question the way you would ask a colleague. Hyperstock works out which Linnworks data it needs, retrieves it, combines it and gives you a clear answer you can act on.',
      'It understands everyday ecommerce language, so your team asks about best-sellers, stock cover or orders stuck in the queue, not API endpoints or database fields.',
      'Example questions:',
    ],
    points: [
      'Which products could run out in the next 14 days?',
      'Which open orders are blocked by stock?',
      'What were our top 20 SKUs by revenue last month?',
      'What is the MOQ and lead time for this supplier?',
      "How much cash is tied up in stock that hasn't sold?",
      'Why are customers returning SKU ABC-123?',
    ],
    images: [team, office],
  },
  capabilities: {
    kicker: 'Capabilities',
    heading: 'What Hyperstock AI can do with your Linnworks data',
    lead: 'Six areas of your operation, available in one conversation.',
    items: [
      {
        title: 'Stock and inventory health',
        lead: 'See what you have, where it is and where problems are building.',
        points: [
          'Stock levels across every location',
          'Low-stock items and quantities required',
          'Consumption, sales velocity and estimated stock cover',
          'Health checks: zero or negative stock, oversold items, missing suppliers, stock held nowhere, inactive items, items below minimum',
          'Dead stock and the capital tied up in it',
        ],
        after: 'Ask: "Which products are below minimum and have no supplier set?"',
      },
      {
        title: 'Orders',
        lead: 'Answer customer service and fulfilment questions without opening five screens.',
        points: [
          'Open and unfulfilled orders with line items',
          'Orders blocked by stock issues',
          'Any order by order number or Linnworks order ID',
          'Processed order history with revenue and margin',
        ],
        after: 'Ask: "How many orders are unfulfilled, and which are blocked?"',
      },
      {
        title: 'Sales performance',
        lead: 'Sales analysis without building another spreadsheet.',
        points: [
          'Top products by units or revenue',
          'SKU sales and margin by channel',
          'Channel performance comparison',
          'Sales trends over any period',
        ],
        after: 'Ask: "Which channel made the most margin last month?"',
      },
      {
        title: 'Purchasing and suppliers',
        lead: 'Give buyers the facts they need before they reorder.',
        points: [
          'Purchase orders with supplier, value and due dates',
          'Full purchase order detail with line items',
          'Supplier contacts, country and currency',
          'Minimum order quantity, pack size and lead time',
        ],
        after: 'Ask: "When is the next delivery for SKU ABC-123?"',
      },
      {
        title: 'Warehouses',
        lead: 'A clear view of stock across sites and fulfilment centres.',
        points: [
          'All warehouses and fulfilment-centre status',
          'Stock for a product at a specific location',
          'Stock movement history with notes',
        ],
        after: 'Ask: "Where do we hold stock for SKU ABC-123?"',
      },
      {
        title: 'Returns and shipping',
        lead: 'Spot product and quality issues that sales figures hide.',
        points: ['Returned items and return reasons', 'Refund status', 'Configured shipping services and couriers'],
        after: 'Ask: "Which products are returned most, and why?"',
      },
    ] satisfies Feature[],
  },
  multi: {
    kicker: 'Multi-tool questions',
    heading: 'One question. Several Linnworks tools working together.',
    lead: [
      'Hyperstock is not a set of API lookups with a chat box on top. A real business question usually needs data from more than one place, and Hyperstock joins it up for you.',
      'Example: “Which of my best-selling products are at risk of running out before replacement stock arrives?”',
    ],
    points: [
      'Find the best-sellers: ranks products by revenue or units for the period you choose.',
      'Check what’s on hand: pulls current stock for those SKUs across every warehouse.',
      'Measure the burn rate: uses consumption history to estimate the days of cover left.',
      'Compare with incoming stock: matches open purchase orders and due dates, then flags the gaps.',
    ],
    images: [picture('chip', 1200, 800, 'Glowing AI chip on a circuit board')],
  },
  faq: { kicker: 'FAQ’s', heading: 'Hyperstock AI for Linnworks: Questions and Answers' },
  questions: [
    { title: 'What is Hyperstock AI for Linnworks?', text: 'Hyperstock AI (HAI) is an AI inventory and operations assistant from Rishvi Ltd that connects to your authorised Linnworks data. Your team can ask plain-English questions about stock, products, orders, sales, purchase orders, suppliers, warehouses and returns, and get clear answers in seconds.' },
    { title: 'Can AI connect to Linnworks?', text: 'Yes. Linnworks provides an API for integrations. Hyperstock AI connects through Rishvi’s Linnworks MCP server, which turns the API into 33 business-level tools, with 31 read tools available to the assistant.' },
    { title: 'What can I ask Hyperstock about my Linnworks inventory?', text: 'You can ask about stock across warehouses, low-stock items, incoming stock and due dates, consumption and estimated stock cover, stock health issues such as negative or oversold stock, and dead stock with the capital tied up in it.' },
    { title: 'Can Hyperstock AI tell me when stock will run out?', text: 'Yes. Hyperstock analyses consumption and sales velocity to estimate each product’s days of cover. It then compares that with incoming purchase orders to show which products may run out before replacement stock arrives.' },
    { title: 'Can Hyperstock analyse Linnworks sales and margin?', text: 'Yes. It retrieves top products by units or revenue, SKU-level sales and margin by channel, channel performance and sales trends, and searches processed orders by date range.' },
    { title: 'Can Hyperstock check Linnworks purchase orders and suppliers?', text: 'Yes. It retrieves purchase orders with supplier, value and due dates, full PO line items, supplier contact details, and supplier terms including minimum order quantity, pack size and lead time.' },
    { title: 'Can Hyperstock AI change my Linnworks account?', text: 'No. The assistant only has access to read tools. The two write operations on the MCP server, update_stock_levels and create_purchase_order, are not exposed to the chatbot.' },
    { title: 'Does Hyperstock replace Linnworks?', text: 'No. Linnworks remains your operations platform. Hyperstock adds a dashboard and a conversational layer on top, so your team can investigate Linnworks data faster.' },
    { title: 'Does Hyperstock work with multiple Linnworks warehouses?', text: 'Yes. It lists warehouses and fulfilment centres, shows stock for a product at any location, and retrieves stock movement history for a location.' },
  ],
  closing: {
    kicker: 'Contact Us',
    heading: 'Your Linnworks data already has the answers. Let your team find them faster.',
    lead: ['See Hyperstock AI working on real Linnworks questions in a 30-minute demo with a Rishvi Linnworks specialist.'],
    action: { label: 'Book a Hyperstock AI demo', href: booking },
    images: [closingImage],
  },
}

/** As on rishvi.co.uk/linnworks/linnworks-ai-agent/ */
export const agent = {
  slug: 'linnworks-ai-agent',
  name: 'Linnworks AI agent',
  metaTitle: 'Linnworks AI Agent',
  metaDescription:
    'Linnworks AI agents that check stock, triage blocked orders and draft purchase orders for your approval. Packaged agent coming soon; custom agents available now.',
  intro: {
    kicker: 'Linnworks AI agent',
    heading: 'Linnworks AI Agent: coming soon. Custom agents available now.',
    paragraphs: [
      'An AI agent that works through your Linnworks operation on its own schedule. It checks stock, spots blocked orders, prepares purchase orders and asks a person to approve before anything changes.',
    ],
    action: { label: 'Build a Custom Agent Now', href: booking },
    images: [picture('key', 1280, 716, 'Glowing AI key on a keyboard')],
  },
  facts: facts([1, 'Approval Before any Change'], [6, 'Operational Areas Covered'], [33, 'Linnworks MCP tools']),
  versus: {
    kicker: 'Assistant vs agent',
    heading: "AI assistant or AI agent: what's the difference?",
    lead: 'An AI assistant answers when you ask. An AI agent works towards a goal on its own, then reports back.',
    hyperstockHref: pageHref(routes.hyperstockAiHai),
    assistant:
      'is an assistant: you ask “what could run out this fortnight?” and it answers. A Linnworks AI agent is given a job, such as “keep A-class products in stock”, and runs it every morning. It gathers the data, works out what needs doing, and either reports or prepares the action for approval.',
    shared: 'Both run on the same Linnworks MCP server, so an agent uses exactly the tools and guardrails you already trust.',
    images: [team, office],
    columns: ['', 'Assistant', 'Agent'],
    rows: [
      ['Starts when', 'You ask', 'On a schedule or trigger'],
      ['Works on', 'One question', 'A goal or playbook'],
      ['Output', 'An answer', 'A report or a prepared action'],
      ['Changes data', 'Never', 'Only after approval'],
    ],
  },
  playbooks: {
    kicker: 'Planned agent playbooks',
    heading: 'What the Linnworks AI agent will do',
    lead: 'These are the first agent playbooks we are building. Each one can also be built for you today as a custom agent.',
    items: [
      card('Replenishment', 'Finds products whose stock cover is shorter than supplier lead time, then drafts purchase orders that respect MOQ and pack size. Prepares POs for approval.'),
      card('Stockout watch', 'Checks best-sellers daily against consumption and incoming stock, and alerts you before a gap opens.'),
      card('Blocked order triage', 'Groups orders blocked by stock and shows which will clear with incoming deliveries and which need action. Reports to customer service.'),
      card('Stock health audit', 'Finds negative stock, oversold items, products without suppliers and items below minimum, then lists the fixes. Runs weekly.'),
      card('Dead stock review', "Totals the capital tied up in products that haven't sold and suggests what to clear or stop buying. Runs monthly."),
      card('Morning operations brief', "A short daily summary of yesterday's sales, today's unfulfilled orders, low stock and deliveries due."),
    ],
  },
  custom: {
    kicker: 'Custom agent service',
    heading: "Need an agent now? We'll build a custom Linnworks agent for you.",
    lead: ['Every Linnworks setup is different. Rishvi builds agents around your own rules, channels, suppliers and reports, on top of the same MCP tools.'],
    points: [
      'Discovery call: we map the task you want off your team’s plate and the rules behind it.',
      'Playbook and tools: we define the agent’s steps, the Linnworks tools it uses and where approval is needed.',
      'Test on your data: the agent runs in report-only mode so you can check its decisions first.',
      'Go live: switch on the schedule and approvals. We monitor and refine with you.',
    ],
    images: [picture('processor', 1400, 900, 'AI processor chip powering an AI agent')],
  },
  faq: { kicker: 'FAQ’s', heading: 'Linnworks AI Agent: Questions and Answers' },
  questions: [
    { title: 'What is a Linnworks AI agent?', text: 'A Linnworks AI agent is software that uses AI to carry out an operational job in Linnworks on its own, such as checking stock cover every morning and preparing purchase orders. It reads Linnworks data through Rishvi’s MCP server and asks a person to approve any change.' },
    { title: 'When will the Linnworks AI agent be available?', text: 'The packaged Linnworks AI agent is in development. Join the early-access list to hear first. If you need an agent sooner, Rishvi builds custom Linnworks agents today.' },
    { title: 'Can a Linnworks AI agent create purchase orders?', text: 'It can prepare them. The agent drafts purchase orders that respect supplier minimum order quantity, pack size and lead time, and only creates them in Linnworks after a person in your team approves.' },
    { title: 'Is it safe to let AI act in Linnworks?', text: 'Agents read data freely but cannot change anything without approval. Only two tools write to Linnworks, update_stock_levels and create_purchase_order, and both sit behind an approval step with a log of who approved what.' },
    { title: 'What is a custom Linnworks agent?', text: 'A custom agent is built by Rishvi around your own rules, channels, suppliers and reports. We define the playbook with you, test it in report-only mode on your data, then switch on scheduling and approvals.' },
    { title: 'How is an agent different from Hyperstock AI?', text: 'Hyperstock AI is a read-only assistant that answers questions when you ask. An agent works towards a goal on a schedule or trigger and can prepare actions for approval. Both use the same Linnworks MCP tools.' },
  ],
  closing: {
    kicker: 'Contact Us',
    heading: 'Be first to put a Linnworks AI agent to work',
    lead: [
      'Linnworks AI agents that check stock, triage blocked orders and draft purchase orders for your approval. Packaged agent coming soon; custom agents available now.',
      'Join the early-access list, or tell us the job you want automated and we’ll scope a custom agent.',
    ],
    action: { label: 'Request a custom agent', href: booking },
    images: [closingImage],
  },
}

const tools = (title: string, ...list: string[]): Topic => ({ title, blocks: [{ list }] })

/** As on rishvi.co.uk/linnworks/linnworks-mcp-server/ */
export const mcp = {
  slug: 'linnworks-mcp-server',
  name: 'Linnworks MCP Server',
  metaTitle: 'Linnworks MCP Server',
  metaDescription:
    "Rishvi's Linnworks MCP server gives AI assistants and agents 33 tools for stock, orders, sales, purchasing, warehouses and returns, with write access locked down.",
  intro: {
    kicker: 'Linnworks MCP Server',
    heading: 'Linnworks MCP Server Connect AI to Linnworks Safely',
    paragraphs: [
      'Connect AI to Linnworks safely. Our Model Context Protocol (MCP) server turns the Linnworks API into 33 business-ready tools for stock, products, orders, sales, purchasing, warehouses and returns, with write access locked down by default.',
    ],
    action: { label: 'Talk to us about Linnworks MCP', href: booking },
    images: [picture('laptop', 1600, 900, 'Laptop for AI and MCP integration')],
  },
  facts: facts([31, 'Read Tools Available'], [2, 'Write Tools, Gated'], [33, 'Linnworks MCP tools']),
  what: {
    kicker: 'Learn More',
    heading: 'What is a Linnworks MCP server?',
    lead: [
      'A Linnworks MCP server is a connector that lets AI assistants and agents use Linnworks data through a set of defined, permissioned tools.',
      'MCP, the Model Context Protocol, is an open standard for connecting AI models to business systems. Instead of handing an AI raw API access, the MCP server exposes named actions such as get_low_stock_items or get_purchase_orders, each with a clear purpose and clear limits.',
      'The AI chooses which tools to call, the server talks to Linnworks, and the results come back in a form the model can reason over. You decide which tools are switched on.',
    ],
    images: [
      picture('white-robot', 1500, 901, 'White robot arm for automation'),
      picture('assistant-bar', 1200, 862, 'AI assistant search bar on a laptop screen'),
    ],
  },
  inventory: {
    kicker: 'Full tool inventory',
    heading: 'All 33 Linnworks MCP tools',
    lead: 'The complete tool inventory, grouped by operational area. Write operations are marked and are not exposed to the Hyperstock AI chatbot.',
    topics: [
      tools(
        'Warehouses (3 tools)',
        'get_locations: Lists warehouses and locations and resolves location names to IDs.',
        'get_location_by_id: Details for one warehouse, including address and fulfilment-centre status.',
        'get_stock_by_location: Stock quantity for a specific product at a specific warehouse.',
      ),
      tools(
        'Products (7 tools)',
        'get_inventory_items: Searches products by SKU, title or barcode.',
        'get_inventory_item_by_id: Full product detail: pricing, dimensions, tax and category.',
        'resolve_skus: Converts SKUs into Linnworks stock item IDs.',
        'get_inventory_count: Total number of inventory items.',
        'get_categories: Product categories with item counts.',
        'get_suppliers: Supplier details: contacts, country and currency.',
        'get_supplier_terms: Supplier minimum order quantity, pack size and lead time.',
      ),
      tools(
        'Stock (8 tools)',
        'get_stock_levels: Stock levels across all locations.',
        'get_low_stock_items: Products that need replenishing.',
        'get_stock_due: Incoming stock and expected arrival dates.',
        'get_stock_consumption: Consumption, sales velocity and estimated stock cover.',
        'get_stock_health: Flags zero or negative stock, missing suppliers, stock held nowhere, inactivity, incoming stock, oversold and below-minimum items.',
        'get_dead_stock: Products with no sales and the capital tied up in them.',
        'get_stock_movement_history: Stock movements and notes for a location.',
        'update_stock_levels: Updates stock levels. Write operation, not exposed to the chatbot.',
      ),
      tools(
        'Orders (6 tools)',
        'get_open_orders: Open orders, with sorting.',
        'get_unfulfilled_orders: Orders awaiting fulfilment, with line items.',
        'get_blocked_orders: Orders blocked by stock issues.',
        'get_order_by_number: Order detail by human-readable order number.',
        'get_order_by_id: Order detail by Linnworks order ID.',
        'search_processed_orders: Historical processed orders with revenue and margin.',
      ),
      tools(
        'Sales (4 tools)',
        'get_top_products: Top sellers by units or revenue.',
        'get_item_sales_stats: SKU-level sales and margin by channel.',
        'get_channel_performance: Sales performance by channel.',
        'get_sales_trend: Sales trends over time.',
      ),
      tools(
        'Purchasing and aftersales (5 tools)',
        'get_purchase_orders: Purchase orders with supplier, value and due date.',
        'get_purchase_order_by_id: Full purchase order with line items.',
        'create_purchase_order: Creates a purchase order. Write operation, not exposed to the chatbot.',
        'get_returns: Returns and return reasons.',
        'get_shipping_services: Configured shipping services and couriers.',
      ),
    ],
  },
  versus: {
    kicker: 'MCP vs raw API',
    heading: 'Why not just use the Linnworks API?',
    lead: ['You can, and we build on it. But a raw API is built for developers, not for AI. Rishvi’s MCP layer adds what an AI needs to answer business questions reliably:'],
    points: [
      'Business-level tools: “dead stock” or “blocked orders” is one call, not five endpoints and a join.',
      'Built-in resolution: SKUs and warehouse names are resolved to Linnworks IDs automatically.',
      'Analysis included: consumption, stock cover and stock health are calculated for the model.',
      'Guardrails: write operations are separated and kept away from conversational AI.',
    ],
    images: [picture('chip', 1200, 800, 'Glowing AI chip on a circuit board')],
  },
  faq: { kicker: 'FAQ’s', heading: 'Linnworks MCP: questions and answers' },
  questions: [
    { title: 'What is MCP?', text: 'MCP, the Model Context Protocol, is an open standard for connecting AI models to external systems. An MCP server exposes named tools that an AI client can discover and call, each doing one defined job.' },
    { title: 'What is the Linnworks MCP server?', text: 'It is an MCP server built by Rishvi Ltd that connects AI to Linnworks through 33 tools covering warehouses, products, stock, orders, sales, purchasing and aftersales. 31 tools read data and 2 write data.' },
    { title: 'Is this an official Linnworks product?', text: 'No. The Linnworks MCP server is built and supported by Rishvi Ltd, a Linnworks Certified Partner, using the Linnworks API. It works with your existing Linnworks account.' },
    { title: 'Can the Linnworks MCP server change my data?', text: 'Only two tools can: update_stock_levels and create_purchase_order. They are not exposed to the Hyperstock AI chatbot and are only enabled for approved workflows you agree with us. All other tools are read-only.' },
    { title: 'Which AI clients work with the Linnworks MCP?', text: 'Any AI client that supports the Model Context Protocol can connect, subject to your setup. The fastest route is Hyperstock AI, Rishvi’s ready-made assistant that already uses the server.' },
    { title: 'What Linnworks data can the MCP server access?', text: 'Warehouses and locations, products, categories, suppliers and supplier terms, stock levels, low stock, incoming stock, consumption, stock health, dead stock and stock movements. It also covers open, unfulfilled, blocked and processed orders, sales statistics, channel performance, purchase orders, returns and shipping services.' },
    { title: 'Can you add custom tools for our Linnworks setup?', text: 'Yes. Rishvi has built Linnworks customisations for over 13 years, including more than 850 custom SQL scripts. We can add tools for your own reports, fields and workflows.' },
  ],
  closing: {
    kicker: 'Contact Us',
    heading: 'Give your AI safe, structured access to Linnworks',
    lead: [
      'Rishvi’s Linnworks MCP server gives AI assistants and agents 33 tools for stock, orders, sales, purchasing, warehouses and returns, with write access locked down.',
      'Talk to a Rishvi Linnworks specialist about connecting the MCP server, choosing tools or building custom ones.',
    ],
    action: { label: 'Talk to us about Linnworks MCP', href: booking },
    images: [closingImage],
  },
}
