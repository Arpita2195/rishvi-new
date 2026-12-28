'use client'

import { Map } from 'lucide-react'
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { externalLinkProps } from '@/shared/lib/externalLink'
import styles from './MapBox.module.css'

const noChanges = () => () => {}

interface MapBoxProps {
  place: string
  search: string
  city: string
  directions: string
  /** The drawn map. */
  children: ReactNode
}

/**
 * Shows a drawn map. Google Maps loads in its place only when asked for, so nothing goes to Google before.
 * Without JavaScript the button is a link to the directions.
 */
export function MapBox({ place, search, city, directions, children }: MapBoxProps) {
  const [open, setOpen] = useState(false)
  const hasScript = useSyncExternalStore(noChanges, () => true, () => false)
  const map = useRef<HTMLIFrameElement>(null)

  // The button is gone, so the keyboard goes on from the map
  useEffect(() => {
    if (open) map.current?.focus({ preventScroll: true })
  }, [open])

  const label = (
    <>
      <Map size={17} strokeWidth={2} aria-hidden="true" />
      View map
    </>
  )

  return (
    <div className={styles.box}>
      {open ? (
        <iframe
          ref={map}
          className={styles.map}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(search)}&t=m&z=14&output=embed&iwloc=near`}
          title={place}
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <>
          {children}
          {hasScript ? (
            <button type="button" className={styles.button} aria-label={`View map: ${city}`} onClick={() => setOpen(true)}>
              {label}
            </button>
          ) : (
            <a href={directions} {...externalLinkProps(directions)} className={styles.button} aria-label={`View map: ${city}`}>
              {label}
            </a>
          )}
        </>
      )}
    </div>
  )
}
