import { canDeliver } from './server/deliver'

export { ContactForm } from './components/ContactForm'
export { ContactResult } from './components/ContactResult'
export { receiveContact } from './server/receiveContact'

/** On the website only once its messages can arrive; while developing always. */
export const contactFormReady = () => canDeliver() || process.env.NODE_ENV === 'development'
