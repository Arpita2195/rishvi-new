import { receiveContact } from '@/features/lead-capture'

export function POST(request: Request) {
  return receiveContact(request)
}
