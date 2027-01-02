'use client'

import { X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { pageHref, routes } from '@/shared/config/routes'
import { messageCard } from '../../data/messageCard'
import styles from './MessageCard.module.css'
import { mayShow, rememberClosed, rememberShown } from './visits'

const WAIT = 20000
const SCREENS = 1.5

/** The message of the live homepage as a small card. It never takes the focus or covers the page. */
export function MessageCard() {
  const [open, setOpen] = useState(false)
  const [obstructed, setObstructed] = useState(false)
  const card = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!mayShow()) return
    const show = () => {
      if (window.scrollY < window.innerHeight * SCREENS) return
      stop()
      rememberShown()
      setOpen(true)
    }
    let listening = false
    const timer = window.setTimeout(() => {
      if (window.scrollY >= window.innerHeight * SCREENS) {
        show()
        return
      }
      listening = true
      window.addEventListener('scroll', show, { passive: true })
    }, WAIT)
    const stop = () => {
      window.clearTimeout(timer)
      if (listening) window.removeEventListener('scroll', show)
    }
    return stop
  }, [])

  // Hide the floating card while the contact form or footer is visible on screen
  useEffect(() => {
    if (!open || typeof IntersectionObserver === 'undefined') return
    const targets = Array.from(document.querySelectorAll('main form, footer'))
    if (!targets.length) return
    const visible = new Set<Element>()
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target)
        else visible.delete(entry.target)
      }
      setObstructed(visible.size > 0)
    })
    targets.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [open])

  const close = useCallback(() => {
    rememberClosed()
    // Someone who closes it with the keyboard goes on in the page, not at its very beginning
    if (card.current?.contains(document.activeElement)) {
      document.getElementById('content')?.focus({ preventScroll: true })
    }
    setOpen(false)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      // Escape belongs to an open window first
      if (event.key === 'Escape' && !document.querySelector('dialog[open]')) close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, close])

  if (!open || obstructed) return null
  return (
    <aside ref={card} className={styles.card} aria-labelledby="message-card-heading">
      <button type="button" className={styles.close} aria-label="Close this message" onClick={close}>
        <X size={20} aria-hidden="true" />
      </button>
      <h2 id="message-card-heading" className={styles.heading}>
        {messageCard.heading}
      </h2>
      {messageCard.paragraphs.map(text => (
        <p key={text}>{text}</p>
      ))}
      <Button href={pageHref(routes.contactUs)} className={styles.action} onClick={rememberClosed}>
        {messageCard.button}
      </Button>
    </aside>
  )
}
