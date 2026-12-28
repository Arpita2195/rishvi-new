import type { Metadata } from 'next'
import { channelHub, ChannelsPage } from '@/features/linnworks'

export const metadata: Metadata = channelHub.meta

export default function Page() {
  return <ChannelsPage />
}
