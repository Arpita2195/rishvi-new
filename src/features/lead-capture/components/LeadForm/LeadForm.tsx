'use client'

import { CircleCheck } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { leadText, type LeadText } from '../../data/lead'
import type { Checked, LeadErrors } from '../../lead.schema'
import type { LeadAnswer } from '../../server/receiveLead'
import { DirectContact } from '../DirectContact'
import { Field, type FieldState } from './Field'
import styles from './LeadForm.module.css'

interface Props {
  /** Goes before the names of the fields in their ids. */
  id: string
  endpoint: string
  /** The rules, loaded with the first field a visitor goes to, so the page itself stays light. */
  loadCheck: () => Promise<(values: unknown) => Checked<unknown>>
  text: LeadText
  nameRequired?: boolean
  /** For a form with a file. The file takes a whole row, and so does the name, which leaves no gap. */
  upload?: boolean
  /** The fields between the phone number and the message. */
  children: (state: FieldState) => ReactNode
}

async function send(endpoint: string, values: FormData, upload?: boolean): Promise<LeadAnswer> {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      // With a file the browser itself sets the type
      headers: { Accept: 'application/json', ...(!upload && { 'Content-Type': 'application/json' }) },
      body: upload ? values : JSON.stringify(Object.fromEntries(values)),
      // A file can take a while on a phone
      signal: AbortSignal.timeout(upload ? 90_000 : 20_000),
    })
    return (await response.json()) as LeadAnswer
  } catch {
    return { status: 'failed' }
  }
}

/**
 * A form that goes to the company by email: name, email, phone, its own fields and a message.
 * It also works without JavaScript: the browser then sends it and opens a result page.
 */
export function LeadForm({ id, endpoint, loadCheck, text, nameRequired, upload, children }: Props) {
  const form = useRef<HTMLFormElement>(null)
  const result = useRef<HTMLDivElement>(null)
  const opened = useRef(0)
  const [state, setState] = useState<'open' | 'sending' | 'sent' | 'failed'>('open')
  const [errors, setErrors] = useState<LeadErrors>({})

  useEffect(() => {
    opened.current = Date.now()
    // From here on our own messages replace the ones of the browser
    if (form.current) form.current.noValidate = true
  }, [])

  useEffect(() => {
    if (state === 'sent' || state === 'failed') result.current?.focus()
  }, [state])

  const read = () => new FormData(form.current ?? undefined)

  const showErrors = (found: LeadErrors) => {
    setErrors(found)
    const first = Array.from(form.current?.elements ?? []).find(
      (el): el is HTMLElement => 'name' in el && String(el.name) in found,
    )
    first?.focus()
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (state === 'sending') return
    setState('sending')
    const values = read()
    // If the rules cannot be loaded, the server still checks
    const checked = await loadCheck().then(check => check(Object.fromEntries(values))).catch(() => null)
    if (checked && 'errors' in checked) {
      setState('open')
      showErrors(checked.errors)
      return
    }
    setErrors({})
    values.set('elapsed', String(Date.now() - opened.current))
    const answer = await send(endpoint, values, upload)
    setState(answer.status === 'invalid' ? 'open' : answer.status)
    if (answer.status === 'invalid') showErrors(answer.errors)
  }

  /** A field that was wrong is checked again while it is being corrected. */
  const recheck = async (event: FormEvent<HTMLFormElement>) => {
    const { name } = event.target as HTMLInputElement
    if (!(name in errors)) return
    const checked = (await loadCheck())(Object.fromEntries(read()))
    const error = 'errors' in checked ? checked.errors[name] : undefined
    setErrors(({ [name]: _, ...others }) => (error ? { ...others, [name]: error } : others))
  }

  if (state === 'sent')
    return (
      <div ref={result} className={styles.sent} role="status" tabIndex={-1}>
        <CircleCheck size={40} strokeWidth={1.8} aria-hidden="true" />
        <h3>{text.sentHeading}</h3>
        <p>{text.sentText}</p>
      </div>
    )

  const fields: FieldState = { idOf: name => `${id}-${name}`, errors }

  return (
    <form
      ref={form}
      className={styles.form}
      action={endpoint}
      method="post"
      encType={upload ? 'multipart/form-data' : undefined}
      onSubmit={submit}
      onChange={recheck}
      onFocus={() => void loadCheck().catch(() => {})}
    >
      <Field name="name" label={leadText.name} state={fields} required={nameRequired} wide={upload}>
        {input => <input {...input} type="text" autoComplete="name" maxLength={100} />}
      </Field>
      <Field name="email" label={leadText.email} state={fields} required>
        {input => <input {...input} type="email" autoComplete="email" maxLength={200} />}
      </Field>
      <Field name="phone" label={leadText.phone} state={fields} required>
        {input => <input {...input} type="tel" autoComplete="tel" maxLength={30} />}
      </Field>
      {children(fields)}
      <Field name="message" label={leadText.message} state={fields} wide>
        {input => <textarea {...input} rows={4} maxLength={5000} data-lenis-prevent />}
      </Field>
      {/* For programs only: people do not see it (server/guard.ts) */}
      <div className={styles.trap} aria-hidden="true">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {state === 'failed' && (
        <div ref={result} className={styles.failed} role="alert" tabIndex={-1}>
          <strong>{text.failedHeading}</strong>
          <p>{leadText.failedText}</p>
          <DirectContact />
        </div>
      )}
      <div className={cx(styles.wide, styles.foot)}>
        <Button type="submit" arrow={state !== 'sending'} aria-disabled={state === 'sending'}>
          {state === 'sending' ? leadText.sending : text.button}
        </Button>
        <p>
          {leadText.privacyBefore} <a href={pageHref(routes.privacyPolicy)}>{leadText.privacyLink}</a>.
        </p>
      </div>
    </form>
  )
}
