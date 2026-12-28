import { Building2, Landmark, Network, Server, ShieldCheck, Users, type LucideIcon } from 'lucide-react'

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

/** The words are those of the pictures on the live pages, with the same numbers and arrows. */
export const models = {
  uae: {
    title: '5-Corner Model',
    corners: [
      { label: 'CORNER 1', title: 'SELLER', lines: ['Accounting Software / ERP'], icon: Building2 },
      { label: 'CORNER 2', lines: ['Accredited Service Provider', '(ASP)', 'FTA Access Point'], icon: ShieldCheck, tone: 'blue' },
      { label: 'CORNER 3', title: 'MOF & FTA', lines: ['E-invoice Validation', 'Tax Data Reporting (TDR)'], icon: Landmark },
      { title: 'Peppol', lines: ['Secure exchange of', 'validated e-invoices'], icon: Network, tone: 'navy' },
      { label: 'CORNER 4', lines: ['Accredited Service Provider', '(ASP)', 'Buyer Access Point'], icon: ShieldCheck, tone: 'blue' },
      { label: 'CORNER 2', title: 'BUYER', lines: ['Accounting Software / ERP'], icon: Server },
      { label: 'CORNER 4', title: 'BUYER', lines: ['Accounting Software / ERP', 'Invoice Received'], icon: Users },
    ],
    steps: [
      'Step 1: the seller, corner 1, submits the e-invoice for validation to the Accredited Service Provider (ASP), corner 2. The invoice is issued.',
      'Step 3: FTA validation by MOF & FTA, corner 3, with e-invoice validation and Tax Data Reporting (TDR).',
      'Step 4: the validation response goes to Peppol, the secure exchange of validated e-invoices.',
      'Step 5: the invoice is shared via Peppol through the buyer access point, corner 4.',
      'Step 6: the invoice is delivered to the buyer.',
    ],
    wide: {
      width: 1160,
      height: 592,
      places: [
        [0, 36, 286, 122],
        [437, 36, 286, 122],
        [874, 36, 286, 122],
        [437, 244, 286, 112],
        [437, 456, 286, 122],
        [0, 456, 286, 122],
        [874, 456, 286, 122],
      ],
      ways: [
        { d: 'M286 84H426', label: { step: 1, lines: ['Submit', 'E-Invoice', 'for Validation'], x: 296, y: 112 }, to: 1 },
        { d: 'M143 169V300H426', both: true, label: { step: 1, lines: ['Invoice Issued'], x: 164, y: 286 }, trip: 'M143 158V300H437', to: 3 },
        { d: 'M723 84H863', label: { step: 3, lines: ['FTA', 'Validation'], x: 736, y: 112 }, to: 2 },
        { d: 'M1017 300H734', label: { step: 4, lines: ['Validation Response'], x: 782, y: 286 }, trip: 'M1017 158V300H723', to: 3 },
        { d: 'M640 158V445', trip: 'M640 356V456', to: 4 },
        { d: 'M437 517H297', label: { step: 5, lines: ['Invoice Shared', 'via Peppol'], x: 296, y: 478 }, to: 5 },
        { d: 'M723 498H863', label: { step: 5, lines: ['InvoiceShared', 'via Peppol'], x: 736, y: 458 }, to: 6 },
        { d: 'M723 534H863', label: { step: 6, lines: ['Delivered', 'to Buyer'], x: 736, y: 562 }, to: 6 },
        { d: 'M520 456V169' },
        { d: 'M1017 456V169' },
      ],
      notes: [{ step: 1, lines: ['Invoice Issued'], x: 512, y: 20 }],
    },
    tall: {
      width: 360,
      height: 1012,
      places: [
        [28, 0, 304, 84],
        [28, 172, 304, 100],
        [28, 336, 244, 104],
        [28, 512, 304, 90],
        [28, 652, 304, 100],
        [28, 884, 146, 128],
        [186, 884, 146, 128],
      ],
      ways: [
        { d: 'M52 84V162', label: { step: 1, lines: ['Submit E-Invoice', 'for Validation'], x: 68, y: 112 }, to: 1 },
        { d: 'M18 42H12V557H18', both: true, label: { step: 1, lines: ['Invoice Issued'], x: 30, y: 492 }, trip: 'M28 42H12V557H28', to: 3 },
        { d: 'M52 272V326', label: { step: 3, lines: ['FTA Validation'], x: 68, y: 306 }, to: 2 },
        { d: 'M348 557H342', label: { step: 4, lines: ['Validation', 'Response'], x: 176, y: 474 }, trip: 'M272 370H348V557H332', to: 3 },
        { d: 'M314 272V642', trip: 'M314 602V652', to: 4 },
        { d: 'M46 752V874', label: { step: 5, lines: ['Invoice', 'Shared', 'via Peppol'], x: 62, y: 790 }, to: 5 },
        { d: 'M192 752V874', label: { step: 5, lines: ['InvoiceShared', 'via Peppol'], x: 216, y: 784 }, to: 6 },
        { d: 'M204 752V874', label: { step: 6, lines: ['Delivered', 'to Buyer'], x: 216, y: 836 }, to: 6 },
        { d: 'M296 652V282' },
        { d: 'M332 948H348V370H282' },
      ],
      notes: [{ step: 1, lines: ['Invoice Issued'], x: 190, y: 158 }],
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
