import { AdminScene } from './AdminScene'
import { AuditScene, CallScene, TeamScene } from './audit'
import { BigCommerceScene } from './BigCommerceScene'
import {
  AppsScene,
  ConnectedScene,
  ForecastScene,
  LabelScene,
  LedgerScene,
  MacroScene,
  OngoingScene,
  RulesScene,
  ShelvesScene,
  SqlScene,
  WorkflowScene,
} from './linnworks'
import {
  CatalogScene,
  ConversionScene,
  DevicesScene,
  DragDropScene,
  ImportScene,
  ManageScene,
  OneStepScene,
  PluginsScene,
} from './magento'
import { JammedScene } from './JammedScene'
import { MagentoScene } from './MagentoScene'
import { ShopifyScene } from './ShopifyScene'
import { BuildingStage, DiscoveryStage, MockupStage, OpenStage, PlanningStage } from './stages'
import { StoreSetupScene } from './StoreSetupScene'
import {
  AdvisoryScene,
  ErpScene,
  MappingScene,
  ProviderScene,
  ReadinessScene,
  StuckScene,
  TestingScene,
} from './uae-invoicing'
import { UaeHubScene, UaeNetworkScene } from './uae-systems'
import {
  ConsultationScene,
  ExchangeScene,
  GaugeScene,
  InvoicingHubScene,
  PlannerScene,
  RolloutScene,
  TransitionScene,
  UkInvoiceScene,
} from './uk-invoicing'
import { WebsiteScene } from './WebsiteScene'
import { WizardScene } from './WizardScene'
import {
  CareScene,
  DesignerScene,
  ExtensionScene,
  FeaturesScene,
  FullShopScene,
  MovingScene,
  ThemeScene,
  TrustScene,
} from './woocommerce'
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
  wizard: WizardScene,
  seo: SeoScene,
  support: SupportScene,
  design: DesignScene,
  customization: CustomizationScene,
  module: ModuleScene,
  upgrade: UpgradeScene,
  maintenance: MaintenanceScene,
  catalog: CatalogScene,
  oneStep: OneStepScene,
  manage: ManageScene,
  conversion: ConversionScene,
  import: ImportScene,
  plugins: PluginsScene,
  dragDrop: DragDropScene,
  devices: DevicesScene,
  theme: ThemeScene,
  fullShop: FullShopScene,
  designer: DesignerScene,
  extension: ExtensionScene,
  moving: MovingScene,
  care: CareScene,
  features: FeaturesScene,
  trust: TrustScene,
  discovery: DiscoveryStage,
  planning: PlanningStage,
  mockup: MockupStage,
  building: BuildingStage,
  open: OpenStage,
  audit: AuditScene,
  team: TeamScene,
  call: CallScene,
  workflow: WorkflowScene,
  sql: SqlScene,
  macro: MacroScene,
  label: LabelScene,
  connected: ConnectedScene,
  rules: RulesScene,
  forecast: ForecastScene,
  apps: AppsScene,
  shelves: ShelvesScene,
  ledger: LedgerScene,
  ongoing: OngoingScene,
  jammed: JammedScene,
  uaeHub: UaeHubScene,
  stuck: StuckScene,
  readiness: ReadinessScene,
  erp: ErpScene,
  provider: ProviderScene,
  mapping: MappingScene,
  testing: TestingScene,
  advisory: AdvisoryScene,
  uaeNetwork: UaeNetworkScene,
  ukInvoice: UkInvoiceScene,
  invoicingHub: InvoicingHubScene,
  transition: TransitionScene,
  planner: PlannerScene,
  consultation: ConsultationScene,
  rollout: RolloutScene,
  gauge: GaugeScene,
  exchange: ExchangeScene,
}

export type DrawingName = keyof typeof drawings
