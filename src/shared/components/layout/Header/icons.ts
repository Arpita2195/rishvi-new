import {
  ArrowLeftRight, Briefcase, Building2, ChartColumn, Code2, FileCheck2, FolderKanban, HandCoins, Hammer, LayoutGrid,
  Megaphone, MousePointerClick, Network, PanelsTopLeft, Plug, Settings2, ShieldCheck, ShoppingBag, ShoppingCart,
  Sparkles, Store, Truck, UserPlus, Users, Workflow, Zap, type LucideIcon,
} from 'lucide-react'
import type { NavLink } from '@/shared/config/navigation'
import { routes } from '@/shared/config/routes'

/** The sections of the dropdowns. The long lists of pages in the mega menu go without. */
const icons: Partial<Record<NavLink['href'], LucideIcon>> = {
  [routes.portfolio]: FolderKanban,
  [routes.career]: Briefcase,
  [routes.linnworksDeveloperServices]: Code2,
  [routes.hireDeveloper]: UserPlus,

  [routes.macros]: Zap,
  [routes.customScripts]: ChartColumn,
  [routes.shippingIntegrations]: Truck,
  [routes.onScreenAutomation]: MousePointerClick,
  [routes.channelIntegrations]: Plug,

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
