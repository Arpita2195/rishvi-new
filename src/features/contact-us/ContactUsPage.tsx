import { Banner } from '@/shared/components/sections/Banner'
import { Channels } from './components/Channels'
import { Locations } from './components/Locations'
import { Message } from './components/Message'
import { Support } from './components/Support'

/** The Contact Us sections, in page order. */
export function ContactUsPage() {
  return (
    <>
      <Banner title="Contact Us" />
      <Channels />
      <Message />
      <Support />
      <Locations />
    </>
  )
}
