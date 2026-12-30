import { receiveCareer } from '@/features/lead-capture'

export function POST(request: Request) {
  return receiveCareer(request)
}
