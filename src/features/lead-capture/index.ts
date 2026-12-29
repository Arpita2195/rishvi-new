import { canDeliver } from './server/deliver'

export { AuditForm } from './components/AuditForm'
export { ContactForm } from './components/ContactForm'
export { LeadResult } from './components/LeadResult'
export { receiveAudit } from './server/receiveAudit'
export { receiveContact } from './server/receiveContact'

/** Forms are on the website only once their messages can arrive; while developing always. */
export const formsReady = () => canDeliver() || process.env.NODE_ENV === 'development'
