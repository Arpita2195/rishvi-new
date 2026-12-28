import { Consulting, Customization, Implementation, Integration, Migration, Training } from './scenes'

/** One drawing per Odoo service: small on its card, large on its own page. */
export const odooScenes = {
  implementation: Implementation,
  customization: Customization,
  integration: Integration,
  migration: Migration,
  training: Training,
  consulting: Consulting,
}

export type OdooSceneName = keyof typeof odooScenes
