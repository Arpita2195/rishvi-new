import { pageHref, routes } from './routes'

/** What a visitor can ask for in an efficiency audit, as in the form on the live site. */
export const auditTopics = [
  'Order processing / workflow',
  'Inventory management',
  'Custom scripts / reporting',
  'Shipping integration',
  'Channel integration',
  'Macros / on-screen automation',
  'AI workflow integration',
  'Not sure yet',
] as const

export type AuditTopic = (typeof auditTopics)[number]

/** The name of a topic in an address: "Order processing / workflow" is order-processing-workflow. */
const topicName = (topic: AuditTopic) => topic.toLowerCase().replace(/[^a-z]+/g, '-')

/** The section with the request form on the Linnworks Efficiency Audit page. */
export const auditRequestHref = `${pageHref(routes.linnworksEfficiencyAudit)}#contact`

/** The same, with the topic already chosen in the form. */
export const auditTopicHref = (topic: AuditTopic) =>
  `${pageHref(routes.linnworksEfficiencyAudit)}?help=${topicName(topic)}#contact`

/** The topic that an address names, if it is one of ours. */
export const topicFromAddress = (search: string): AuditTopic | undefined => {
  const name = new URLSearchParams(search).get('help')
  return auditTopics.find(topic => topicName(topic) === name)
}
