import { AdminScene } from './AdminScene'
import { BigCommerceScene } from './BigCommerceScene'
import { CheckoutScene } from './CheckoutScene'
import { MagentoScene } from './MagentoScene'
import { ShopifyScene } from './ShopifyScene'
import { StoreSetupScene } from './StoreSetupScene'
import { WebsiteScene } from './WebsiteScene'
import { WizardScene } from './WizardScene'
import { WooScene } from './WooScene'
import {
  CustomizationScene,
  DesignScene,
  MaintenanceScene,
  ModuleScene,
  SeoScene,
  SupportScene,
  UpgradeScene,
} from './wordpress'
import { WordPressScene } from './WordPressScene'

/** Every drawing by the name that the page data uses. */
export const drawings = {
  website: WebsiteScene,
  shopify: ShopifyScene,
  magento: MagentoScene,
  woocommerce: WooScene,
  bigcommerce: BigCommerceScene,
  wordpress: WordPressScene,
  admin: AdminScene,
  storeSetup: StoreSetupScene,
  checkout: CheckoutScene,
  wizard: WizardScene,
  seo: SeoScene,
  support: SupportScene,
  design: DesignScene,
  customization: CustomizationScene,
  module: ModuleScene,
  upgrade: UpgradeScene,
  maintenance: MaintenanceScene,
}

export type DrawingName = keyof typeof drawings
