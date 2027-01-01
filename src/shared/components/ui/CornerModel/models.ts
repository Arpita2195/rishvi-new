import { Building2, Landmark, Network, ShieldCheck, Users, type LucideIcon } from 'lucide-react'

/** One corner: a card with an icon, or a card with a coloured head when there is none. */
export interface Corner {
  label?: string
  title?: string
  lines: readonly string[]
  icon?: LucideIcon
  tone?: 'violet' | 'blue' | 'navy'
}

export interface Label {
  /** The number in the round mark. */
  step?: number
  lines: readonly string[]
  x: number
  /** Baseline of the first line. */
  y: number
}

export interface Way {
  /** The line, as an SVG path. */
  d: string
  /** Arrows at both ends. */
  both?: boolean
  label?: Label
  /** Where the document travels, if that is longer than the line. */
  trip?: string
  /** Position of the corner that the document reaches. Ways without it are only drawn. */
  to?: number
}

interface Layout {
  width: number
  height: number
  /** Left, top, width and height of every corner, in their order. */
  places: readonly (readonly [x: number, y: number, w: number, h: number])[]
  /** In the order in which a document takes them. */
  ways: readonly Way[]
  notes?: readonly Label[]
}

export interface Model {
  title: string
  /** Dashed lines. */
  dashed?: boolean
  corners: readonly Corner[]
  /** The same way in words, for screen readers. */
  steps: readonly string[]
  wide: Layout
  /** For small screens: the corners under each other. */
  tall: Layout
}

/**
 * The UAE model follows the Electronic Invoicing Guidelines of the Ministry of Finance (October 2026). The UK model is
 * the picture of the live page, kept at the owner's request; in the GOV.UK roadmap HMRC does not receive the invoices.
 */
export const models = {
  uae: {
    title: '5-Corner Model',
    corners: [
      { label: 'CORNER 1', title: 'SELLER', lines: ['Accounting Software / ERP'], icon: Building2 },
      { label: 'CORNER 2', title: 'SELLER’S ASP', lines: ['Accredited Service Provider', 'Validates the e-invoice'], icon: ShieldCheck, tone: 'blue' },
      { title: 'Peppol', lines: ['Secure exchange of', 'validated e-invoices'], icon: Network, tone: 'navy' },
      { label: 'CORNER 3', title: 'BUYER’S ASP', lines: ['Accredited Service Provider', 'Checks and confirms receipt'], icon: ShieldCheck, tone: 'blue' },
      { label: 'CORNER 4', title: 'BUYER', lines: ['Accounting Software / ERP'], icon: Users },
      { label: 'CORNER 5', title: 'FTA', lines: ['Federal Tax Authority', 'Receives the tax data'], icon: Landmark },
    ],
    steps: [
      'Step 1: the seller, corner 1, sends the invoice data to its Accredited Service Provider (ASP), corner 2.',
      'Step 2: the seller’s ASP validates the e-invoice and sends it via Peppol to the buyer’s ASP, corner 3.',
      'Step 3: at the same time, the seller’s ASP reports the tax data to the Federal Tax Authority (FTA), corner 5.',
      'Step 4: the buyer’s ASP delivers the e-invoice to the buyer, corner 4.',
      'Step 5: the buyer’s ASP also reports the tax data to the Federal Tax Authority.',
    ],
    wide: {
      width: 1160,
      height: 544,
      places: [
        [0, 0, 286, 122],
        [437, 0, 286, 122],
        [437, 216, 286, 112],
        [437, 422, 286, 122],
        [0, 422, 286, 122],
        [874, 211, 286, 122],
      ],
      ways: [
        { d: 'M286 61H426', label: { step: 1, lines: ['Invoice Data'], x: 292, y: 44 }, trip: 'M286 61H437', to: 1 },
        { d: 'M580 122V205', label: { step: 2, lines: ['Sent via Peppol'], x: 598, y: 172 }, trip: 'M580 122V216', to: 2 },
        { d: 'M580 328V411', trip: 'M580 328V422', to: 3 },
        { d: 'M723 61H1017V200', label: { step: 3, lines: ['Tax Data Reported'], x: 764, y: 44 }, trip: 'M723 61H1017V211', to: 5 },
        { d: 'M437 483H297', label: { step: 4, lines: ['Delivered', 'to Buyer'], x: 310, y: 447 }, trip: 'M437 483H286', to: 4 },
        { d: 'M723 483H1017V344', label: { step: 5, lines: ['Tax Data Reported'], x: 764, y: 466 }, trip: 'M723 483H1017V333', to: 5 },
      ],
    },
    tall: {
      width: 360,
      height: 888,
      places: [
        [28, 0, 304, 84],
        [28, 144, 304, 104],
        [28, 312, 304, 90],
        [28, 458, 304, 104],
        [28, 640, 304, 84],
        [28, 784, 304, 104],
      ],
      ways: [
        { d: 'M52 84V133', label: { step: 1, lines: ['Invoice Data'], x: 68, y: 118 }, trip: 'M52 84V144', to: 1 },
        { d: 'M52 248V301', label: { step: 2, lines: ['Sent via Peppol'], x: 68, y: 284 }, trip: 'M52 248V312', to: 2 },
        { d: 'M52 402V447', trip: 'M52 402V458', to: 3 },
        { d: 'M332 196H348V836H343', label: { step: 3, lines: ['Tax Data'], x: 240, y: 284 }, trip: 'M332 196H348V836H332', to: 5 },
        { d: 'M180 562V629', label: { step: 4, lines: ['Delivered', 'to Buyer'], x: 196, y: 592 }, trip: 'M180 562V640', to: 4 },
        { d: 'M28 510H12V836H17', label: { step: 5, lines: ['Tax Data'], x: 28, y: 602 }, trip: 'M28 510H12V836H28', to: 5 },
      ],
    },
  },
  uk: {
    title: 'How UK e-Invoicing Works',
    dashed: true,
    corners: [
      { label: 'Corner 1', title: 'Seller / Supplier', lines: ['Creates Invoice', 'Sends Invoice Data', 'ERP / Accounting System'] },
      { label: 'Corner 2', title: 'Seller Access Point', lines: ['Validates Invoice', 'Structured Format Conversion', 'Secure Invoice Transmission'], tone: 'blue' },
      { label: 'Corner 3', title: 'Buyer Access Point', lines: ['Receives Invoice', 'Validates Data', 'Routes to Buyer System'], tone: 'blue' },
      { label: 'Corner 4', title: 'Buyer / Customer', lines: ['Receives Invoice', 'Accept / Reject', 'ERP / Accounting System'] },
      { label: 'Corner 5', title: 'HMRC Reporting', lines: ['Tax Reporting', 'Digital Record Keeping', 'VAT Compliance'], tone: 'navy' },
    ],
    steps: [
      'Corner 1, the seller or supplier, creates the invoice in the ERP or accounting system and sends the invoice data.',
      'Corner 2, the seller access point, validates the invoice, converts it into a structured format and transmits it securely.',
      'Corner 3, the buyer access point, receives the invoice, validates the data and routes it to the buyer system.',
      'Corner 4, the buyer or customer, receives the validated e-invoice and accepts or rejects it.',
      'Corner 5, HMRC reporting, receives the validated e-invoice and exchanges reporting data with the buyer access point, for tax reporting, digital record keeping and VAT compliance.',
    ],
    wide: {
      width: 1160,
      height: 540,
      places: [
        [0, 0, 286, 176],
        [437, 0, 286, 176],
        [437, 364, 286, 176],
        [0, 364, 286, 176],
        [874, 182, 286, 176],
      ],
      ways: [
        { d: 'M286 88H426', label: { lines: ['Invoice Data'], x: 312, y: 74 }, to: 1 },
        { d: 'M723 88H1017V171', label: { lines: ['Validated e-Invoice'], x: 770, y: 74 }, trip: 'M723 88H1017V182', to: 4 },
        { d: 'M560 187V353', both: true, trip: 'M560 176V364', to: 2 },
        { d: 'M426 452H297', both: true, label: { lines: ['Validated', 'e-Invoice'], x: 326, y: 414 }, trip: 'M437 452H286', to: 3 },
        { d: 'M660 353V270H863', both: true, label: { lines: ['Reporting Data'], x: 700, y: 256 }, trip: 'M660 364V270H874', to: 4 },
        { d: 'M723 440H1003V369', trip: 'M723 440H1003V358', to: 4 },
        { d: 'M1031 358V474H734', label: { lines: ['Reporting Data'], x: 800, y: 502 }, trip: 'M1031 358V474H723', to: 2 },
        { d: 'M143 187V353', both: true },
      ],
    },
    tall: {
      width: 360,
      height: 984,
      places: [
        [28, 0, 304, 142],
        [28, 200, 304, 142],
        [28, 634, 304, 142],
        [28, 842, 304, 142],
        [28, 400, 304, 142],
      ],
      ways: [
        { d: 'M180 142V190', label: { lines: ['Invoice Data'], x: 194, y: 172 }, to: 1 },
        { d: 'M180 342V390', label: { lines: ['Validated e-Invoice'], x: 194, y: 372 }, to: 4 },
        { d: 'M342 271H348V705H342', both: true, trip: 'M332 271H348V705H332', to: 2 },
        { d: 'M180 786V832', both: true, label: { lines: ['Validated e-Invoice'], x: 194, y: 814 }, trip: 'M180 776V842', to: 3 },
        { d: 'M52 552V624', both: true, label: { lines: ['Reporting Data'], x: 66, y: 593 }, trip: 'M52 634V542', to: 4 },
        { d: 'M190 634V552', trip: 'M190 634V542', to: 4 },
        { d: 'M206 542V624', label: { lines: ['Reporting Data'], x: 220, y: 593 }, trip: 'M206 542V634', to: 2 },
        { d: 'M18 71H12V913H18', both: true },
      ],
    },
  },
} as const satisfies Record<string, Model>

export type ModelName = keyof typeof models
