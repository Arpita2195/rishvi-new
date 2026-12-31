import {
  Archive, ArrowLeftRight, Barcode, Bot, Box, Boxes, Briefcase, Building2, CalendarCheck, CalendarClock, ChartColumn,
  ChartPie, ClipboardCheck, Code2, CreditCard, Database, Eye, FileCheck2, FilePlus2, FileText, FolderKanban, Gauge,
  GitCompareArrows, Globe, HandCoins, Hammer, History, Layers, LayoutGrid, Link2, ListChecks, MapPin, Megaphone,
  MessageSquareText, MousePointerClick, Music, Network, Package, PackageCheck, Palette, PanelsTopLeft, PencilLine,
  Percent, PhoneOff, Play, Plug, Printer, Puzzle, RefreshCw, Replace, Route, Ruler, Scale, ScanLine, ScanSearch,
  Search, Server, Settings2, ShieldCheck, ShoppingBag, ShoppingCart, Smartphone, Sparkles, Split, StickyNote, Store,
  Tag, TrendingUp, TriangleAlert, Truck, UserPlus, Users, Warehouse, Webhook, Workflow, Zap, type LucideIcon,
} from 'lucide-react'
import type { NavLink } from '@/shared/config/navigation'
import { routes } from '@/shared/config/routes'

/** The sections and pages of the dropdown menus. */
const icons: Partial<Record<NavLink['href'], LucideIcon>> = {
  [routes.portfolio]: FolderKanban,
  [routes.career]: Briefcase,
  [routes.linnworksDeveloperServices]: Code2,
  [routes.hireDeveloper]: UserPlus,

  [routes.macros]: Zap,
  [routes.missingPhoneNumberAndEmail]: PhoneOff,
  [routes.printShippingLabelAndSaveInFtp]: Printer,
  [routes.assignPaymentMethodBySource]: CreditCard,
  [routes.shippingDeliveryNote]: FileText,
  [routes.markOrderShippingLabelPrinted]: Tag,
  [routes.autoArchiveInventory]: Archive,
  [routes.reduceItemsDiscount]: Percent,
  [routes.iossNote]: StickyNote,
  [routes.autoFileManifest]: ClipboardCheck,
  [routes.amazonCustomisation]: PackageCheck,
  [routes.orderAddressCharacterReplacement]: Replace,
  [routes.hypershipAi]: Sparkles,

  [routes.customScripts]: ChartColumn,
  [routes.orderInvoicePrintingHistory]: History,
  [routes.salesBySubSourceChannels]: ChartColumn,
  [routes.channelInventoryReportByLocation]: MapPin,
  [routes.multiChannelPriceComparisonDescription]: Scale,
  [routes.stockItemDimensionsAndPackaging]: Box,
  [routes.ebayOrdersWithItemDetails]: ShoppingBag,
  [routes.productCommodityCodes]: Barcode,
  [routes.activeFbaInventoryAnalysis]: Warehouse,
  [routes.salesAnalysisOfProcessedOrders]: TrendingUp,
  [routes.channelInventoryAggregationBySourceAndSubsources]: Layers,
  [routes.ebayChannelLinkingReport]: Link2,
  [routes.channelLinkingReport]: GitCompareArrows,
  [routes.skuDetailsSizeColourAndQuantity]: Palette,
  [routes.fbaShipmentTaskDetails]: ListChecks,
  [routes.inventorySalesAnalysisByCategory]: ChartPie,
  [routes.skusWithInvalidBinRackInAisle]: TriangleAlert,
  [routes.retrieveLinkedSkusAndReplace]: RefreshCw,
  [routes.retrieveLinkedChannelSkus]: Search,

  [routes.shippingIntegrations]: Truck,
  [routes.dhlDeIntegration]: Package,
  [routes.streamShippingIntegration]: Route,
  [routes.streamShippingAndPlanning]: CalendarCheck,

  [routes.onScreenAutomation]: MousePointerClick,
  [routes.changeDespatchDate]: CalendarClock,
  [routes.packageSplitter]: Split,
  [routes.runMacro]: Play,
  [routes.renameSku]: PencilLine,

  [routes.channelIntegrations]: Plug,
  [routes.bandcampChannelIntegration]: Music,
  [routes.ecwidChannelIntegration]: Store,
  [routes.shopwareChannelIntegration]: ShoppingCart,
  [routes.webflowIntegration]: Globe,

  [routes.customizationApps]: Puzzle,
  [routes.hyperstockInventoryManagement]: Smartphone,
  [routes.revolutionizingInventoryManagement]: Boxes,
  [routes.hyperlookForLinnworks]: Eye,
  [routes.amazonCustomInformationToNotes]: FilePlus2,
  [routes.convertChannelNotesToExternalNotes]: MessageSquareText,
  [routes.activeAntsFulfilment]: Bot,
  [routes.hyperPosForLinnworks]: ScanLine,
  [routes.volumetricPackage]: Ruler,
  [routes.linnworksOptimisationServices]: Gauge,
  [routes.linnworksAutomationRulesEngine]: Workflow,
  [routes.linnworksReportingSql]: Database,

  [routes.hyperstockAiHai]: Sparkles,
  [routes.linnworksAiAgent]: Bot,
  [routes.linnworksMcpServer]: Server,
  [routes.linnworksApiIntegration]: Webhook,
  [routes.linnworksEfficiencyAudit]: ScanSearch,

  [routes.shopifyDevelopment]: ShoppingBag,
  [routes.magentoServices]: Store,
  [routes.woocommerceDevelopment]: ShoppingCart,
  [routes.bigcommerce]: Building2,
  [routes.wordpressDevelopment]: PanelsTopLeft,

  [routes.powerAutomate]: Workflow,
  [routes.powerAi]: Sparkles,
  [routes.powerBuild]: Hammer,
  [routes.powerGovern]: ShieldCheck,
  [routes.powerMigrate]: ArrowLeftRight,
  [routes.powerSetup]: Settings2,
  [routes.softwareDevelopment]: Code2,
  [routes.digitalMarketing]: Megaphone,
  [routes.virtualServices]: Users,
  [routes.multichannelSolutions]: Network,

  [routes.uaeEInvoicing]: FileCheck2,
  [routes.ukEInvoicing]: HandCoins,
}

/** For the entry without a page of its own. */
export const otherIcon = LayoutGrid

export const iconOf = (href?: NavLink['href']) => (href ? icons[href] : otherIcon)
