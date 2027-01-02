import { site } from '@/shared/config/site'
import type { TextItem } from '@/shared/types/content'

/** The page's words, as on rishvi.co.uk/contact-us/, with two spelling mistakes corrected */
export interface Channel extends TextItem {
  drawing: 'chat' | 'email' | 'phone'
  action: string
  href: string
}

export const channels: Channel[] = [
  {
    drawing: 'chat',
    title: 'Chat With Us',
    text: "We've got live experts waiting to help you Monday to Friday from 9am to 6pm UK time.",
    action: 'Chat With Us',
    href: site.whatsapp.href,
  },
  {
    drawing: 'email',
    title: 'Email Us',
    text: "Simply drop us an email at info@rishvi.co.uk and you'll receive a reply within one working day.",
    action: 'Email Us',
    href: `mailto:${site.email}`,
  },
  {
    drawing: 'phone',
    title: 'Give us a call',
    text: 'Our experts are standing by Monday to Friday from 9am to 6pm UK time.',
    // Not the number in the footer (site.phone); the live page has both
    action: '07536677692',
    href: 'tel:07536677692',
  },
]

export const message = {
  kicker: 'Contact Us',
  heading: 'Send Us Message',
}

export const nextSteps = {
  kicker: 'Process',
  heading: 'What Happens Next',
  lead: 'No hard sell. Just a clear conversation about what would save your team the most time.',
  steps: [
    {
      number: '01',
      title: 'We reply within a working day',
      text: 'A specialist reads your message and suggests a convenient time to chat.',
    },
    {
      number: '02',
      title: 'Free 30-minute review',
      text: 'We look at your setup together and spot quick wins you can act on right away.',
    },
    {
      number: '03',
      title: 'Clear proposal',
      text: 'Scope, timeline and price, agreed up front before any work starts.',
    },
  ],
}

export const support = {
  kicker: 'Support',
  heading: 'Support & Response Times',
}

/** A paragraph that starts with bold words. */
export interface Note {
  term: string
  text: string
}

export const supportHours: Note[] = [
  {
    term: 'Standard support:',
    text: 'Monday to Friday, 09:00-18:00 UK time, excluding UK bank holidays.',
  },
  {
    term: 'Premium support:',
    text: 'where your signed support agreement includes it, also covers Saturdays, 09:00-18:00 UK time.',
  },
]

export const hoursNote =
  'Response times below are counted within the support hours that apply to your account.'

export const ticket = {
  term: 'Raise a ticket:',
  before: 'email',
  email: 'support@rishvi.co.uk',
  after:
    'with your company name, the system affected (for example Linnworks, an integration or an app), what is happening, and any order numbers or screenshots. Please don’t send passwords or full customer data by email.',
}

export const priorityColumns = {
  priority: 'Priority',
  meaning: 'What it means',
  example: 'Example',
  response: 'First response',
}

export interface Priority {
  code: 'P1' | 'P2' | 'P3' | 'P4'
  name: string
  meaning: string
  example: string
  response: string
}

export const priorities: Priority[] = [
  {
    code: 'P1',
    name: 'Critical',
    meaning: 'A core business process has stopped and there is no workaround',
    example: 'Orders not importing or despatching; an integration fully down',
    response: 'Within 1 working hour',
  },
  {
    code: 'P2',
    name: 'High',
    meaning: 'A core process is badly affected, or a workaround exists but is hard to use',
    example: 'Some channels failing; a macro giving wrong results on live orders',
    response: 'Within 2 working hours',
  },
  {
    code: 'P3',
    name: 'Normal',
    meaning: 'A fault that is not urgent; work can continue',
    example: 'A report showing wrong figures; one rule misbehaving',
    response: 'Within 1 working day',
  },
  {
    code: 'P4',
    name: 'Low',
    meaning: 'A minor issue, question or how-to',
    example: 'A layout tweak; “how do I…?”',
    response: 'Within 2 working days',
  },
]

export const supportNotes: Note[] = [
  {
    term: '“First response”',
    text: 'means a support engineer has reviewed your ticket and replied. It is not a fix time. We will keep you updated until the ticket is resolved, at least daily for P1 and P2. We set the priority based on business impact; if you think a ticket is more urgent, reply to it and we will review the priority.',
  },
  {
    term: 'Ticket types:',
    text: 'incidents (something we built or support has stopped working), change requests, new work, questions and access requests. Change requests and new work are quoted separately or taken from your support hours. Faults in Linnworks itself, marketplaces, carriers or your own devices and networks are outside our support, but we will tell you who to contact and can help for a charge.',
  },
]

export const agreementNote =
  'Your proposal or support agreement sets out the support that applies to your account. Where it differs from this page, your agreement applies.'

export const locations = {
  kicker: 'Visit Us',
  heading: 'Our Locations',
  button: 'Get Directions',
}

export interface Office {
  country: string
  city: string
  address: string
  directions: string
  /** What the Google map looks for; also its title. */
  place: string
}

export const offices: Office[] = [
  {
    country: 'UK',
    city: 'London',
    address: 'Suite 1, 1st Floor, 730 Romford Road, London, E12 6BT, United Kingdom',
    directions: 'https://maps.app.goo.gl/piXkXSQJZ1tuG4xq9',
    place: 'Suite 1, 1st Floor, 730 Romford Road, London E12 6BT',
  },
  {
    country: 'India',
    city: 'Ahmedabad',
    address: 'Office No.612, Sun Gravitas, Near Shyamal Cross Road, Satellite, Ahmedabad - 380015',
    directions: 'https://maps.app.goo.gl/z3dGYpugXAQC14Tx9',
    place: 'Office No.612,Sun Gravitas,Near Shyamal Cross Road,Satellite, Ahmedabad, 380015',
  },
]
