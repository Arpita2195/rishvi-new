import type { ComponentType } from 'react'
import { routes, type RoutePath } from '@/shared/config/routes'
import * as services from './services'

/** The drawing on each service card of the main Linnworks page. */
export const serviceDrawings: Partial<Record<RoutePath, ComponentType>> = {
  [routes.macros]: services.MacrosScene,
  [routes.customScripts]: services.ScriptsScene,
  [routes.shippingIntegrations]: services.ShippingScene,
  [routes.onScreenAutomation]: services.OnScreenScene,
  [routes.channelIntegrations]: services.ChannelsScene,
  [routes.customizationApps]: services.AppsScene,
  [routes.hyperstockInventoryManagement]: services.StockScene,
  [routes.revolutionizingInventoryManagement]: services.InventoryScene,
  [routes.hyperlookForLinnworks]: services.InsightsScene,
  [routes.dhlDeIntegration]: services.DeliveryScene,
  [routes.convertChannelNotesToExternalNotes]: services.NotesScene,
}
