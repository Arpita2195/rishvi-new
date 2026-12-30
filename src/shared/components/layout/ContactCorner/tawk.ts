export type ChatState = 'closed' | 'loading' | 'open' | 'failed'

/** The part of the Tawk.to JavaScript API that this site uses. */
interface TawkApi {
  onLoad?: () => void
  onChatStarted?: () => void
  onChatEnded?: () => void
  onChatMinimized?: () => void
  maximize?: () => void
  showWidget?: () => void
  hideWidget?: () => void
  isChatOngoing?: () => boolean
}

declare global {
  interface Window {
    Tawk_API?: TawkApi
    Tawk_LoadStart?: Date
  }
}

const KEY = 'chat-ongoing'
const LONGEST_WAIT = 15000

/** Remembers until the tab closes that a chat is going on. */
export const ongoingChat = {
  get() {
    try {
      return sessionStorage.getItem(KEY) === '1'
    } catch {
      return false
    }
  },
  set(on: boolean) {
    try {
      if (on) sessionStorage.setItem(KEY, '1')
      else sessionStorage.removeItem(KEY)
    } catch {
      // Storage is blocked: the chat then ends with the page
    }
  },
}

/** Loads Tawk.to on first use and opens its window. `quietly` brings back a chat without opening the window. */
export function openChat(src: string, onState: (state: ChatState) => void, { quietly = false } = {}) {
  const loaded = window.Tawk_API
  if (loaded?.maximize) {
    loaded.showWidget?.()
    loaded.maximize()
    onState('open')
    return
  }

  onState('loading')
  const script = document.createElement('script')
  let finished = false

  const fail = () => {
    if (finished) return
    finished = true
    window.clearTimeout(timer)
    script.remove()
    delete window.Tawk_API
    onState(quietly ? 'closed' : 'failed')
  }
  const timer = window.setTimeout(fail, LONGEST_WAIT)

  const api: TawkApi = {
    onLoad() {
      if (finished) {
        // It came after all, but the visitor was already sent to the contact page
        api.hideWidget?.()
        return
      }
      finished = true
      window.clearTimeout(timer)
      if (!quietly) api.maximize?.()
      onState('open')
    },
    onChatStarted: () => ongoingChat.set(true),
    onChatEnded: () => ongoingChat.set(false),
    onChatMinimized() {
      // During a chat the bubble of Tawk.to stays, because it shows new answers
      if (api.isChatOngoing?.()) return
      api.hideWidget?.()
      onState('closed')
    },
  }
  window.Tawk_API = api
  window.Tawk_LoadStart = new Date()

  script.async = true
  script.src = src
  // No crossOrigin as in Tawk's own snippet: their server does not always send the header it needs
  script.onerror = fail
  document.head.append(script)
}
