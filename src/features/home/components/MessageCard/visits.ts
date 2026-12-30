const KEY = 'message-card'
const REST = 30 * 24 * 60 * 60 * 1000

/** Once per visit, and not for 30 days after a visitor closed or used the card. */
export function mayShow(): boolean {
  try {
    const closed = Number(localStorage.getItem(KEY) ?? 0)
    return !sessionStorage.getItem(KEY) && Date.now() - closed > REST
  } catch {
    // Without storage it would come back on every page view, so it stays away
    return false
  }
}

export function rememberShown() {
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {
    // Nothing to do without storage
  }
}

export function rememberClosed() {
  try {
    localStorage.setItem(KEY, String(Date.now()))
  } catch {
    // Nothing to do without storage
  }
}
