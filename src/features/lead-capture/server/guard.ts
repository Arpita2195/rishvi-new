import 'server-only'

const MAX_BYTES = 40_000
const MIN_FILL_MS = 2000
const WINDOW_MS = 10 * 60_000
const MAX_PER_WINDOW = 5

const recent = new Map<string, number[]>()

/**
 * Whether this visitor has already sent several messages in the last minutes. It counts in the
 * memory of one server. Vercel may run several at once and restarts them often, so this slows
 * down simple spam but is no firm limit; that would need a shared store or Vercel's firewall.
 */
export function tooMany(request: Request): boolean {
  const visitor = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  const now = Date.now()
  for (const [key, times] of recent) if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key)
  const times = (recent.get(visitor) ?? []).filter(time => now - time < WINDOW_MS)
  if (times.length >= MAX_PER_WINDOW) return true
  recent.set(visitor, [...times, now])
  return false
}

/** Only forms on this website; browsers send the Origin header with every form. */
export function sameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin')
  if (!origin || !URL.canParse(origin)) return false
  return new URL(origin).host === request.headers.get('host')
}

/** The fields of a sent form, or null when it is too large or in another format. */
export async function readFields(request: Request): Promise<Record<string, unknown> | null> {
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BYTES) return null
  const type = request.headers.get('content-type') ?? ''
  const body = await request.text()
  if (body.length > MAX_BYTES) return null
  if (type.startsWith('application/x-www-form-urlencoded')) return Object.fromEntries(new URLSearchParams(body))
  if (!type.startsWith('application/json')) return null
  try {
    const fields: unknown = JSON.parse(body)
    return typeof fields === 'object' && fields !== null ? { ...fields } : null
  } catch {
    return null
  }
}

/**
 * `website` is a field that people do not see, so only programs fill it in. `elapsed` is how long
 * the form was open; without JavaScript it is empty and cannot be checked.
 */
export function looksAutomatic({ website, elapsed }: Record<string, unknown>): boolean {
  return Boolean(website) || (Boolean(elapsed) && Number(elapsed) < MIN_FILL_MS)
}
