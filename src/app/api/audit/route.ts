import { receiveAudit } from '@/features/lead-capture'

export function POST(request: Request) {
  return receiveAudit(request)
}
