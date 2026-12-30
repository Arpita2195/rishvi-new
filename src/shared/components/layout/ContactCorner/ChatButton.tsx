'use client'

import { LoaderCircle, MessageCircle, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { pageHref, routes } from '@/shared/config/routes'
import { site } from '@/shared/config/site'
import { cx } from '@/shared/lib/cx'
import styles from './ContactCorner.module.css'
import { ongoingChat, openChat, type ChatState } from './tawk'

/**
 * Opens the company's Tawk.to chat. Nothing of Tawk.to loads before the click.
 * One exception: a visitor who is in the middle of a chat keeps it on the next page.
 */
export function ChatButton() {
  const [state, setState] = useState<ChatState>('closed')
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (ongoingChat.get()) openChat(site.chatScript, setState, { quietly: true })
  }, [])

  const dismiss = useCallback(() => {
    setState('closed')
    button.current?.focus({ preventScroll: true })
  }, [])

  // The Tawk.to window, or its own bubble while a chat is going on, takes this place
  if (state === 'open') return null

  const loading = state === 'loading'
  return (
    <>
      <button
        ref={button}
        type="button"
        className={cx(styles.button, styles.chat)}
        aria-label={loading ? 'The chat is loading' : 'Open the chat'}
        aria-busy={loading}
        onClick={() => !loading && openChat(site.chatScript, setState)}
      >
        {loading ? (
          <LoaderCircle size={26} className={styles.spinner} aria-hidden="true" />
        ) : (
          <MessageCircle size={26} aria-hidden="true" />
        )}
      </button>
      <div role="status">
        {state === 'failed' && (
          <div className={styles.note}>
            <p>
              The chat could not load. Please use our <a href={pageHref(routes.contactUs)}>contact page</a>.
            </p>
            <button type="button" className={styles.noteClose} aria-label="Close this message" onClick={dismiss}>
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </>
  )
}
