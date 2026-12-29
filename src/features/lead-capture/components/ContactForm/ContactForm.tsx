'use client'

import { ChevronDown, CircleAlert, CircleCheck } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import type { ContactErrors, ContactField } from '../../contact.schema'
import { contactEndpoint, contactServices, contactText } from '../../data/contact'
import type { ContactAnswer } from '../../server/receiveContact'
import { DirectContact } from '../DirectContact'
import styles from './ContactForm.module.css'

/** Loaded with the first field a visitor goes to, so the page itself stays light. */
const loadRules = () => import('../../contact.schema')

interface FieldProps {
  name: ContactField
  required?: boolean
  error?: string
  wide?: boolean
  children: ReactNode
}

function Field({ name, required, error, wide, children }: FieldProps) {
  return (
    <div className={cx(styles.field, wide && styles.wide)}>
      <label htmlFor={`contact-${name}`}>
        {contactText[name]}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`contact-${name}-error`} className={styles.error}>
          <CircleAlert size={17} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

async function send(values: Record<string, unknown>): Promise<ContactAnswer> {
  try {
    const response = await fetch(contactEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(20_000),
    })
    return (await response.json()) as ContactAnswer
  } catch {
    return { status: 'failed' }
  }
}

/** The contact form. It also works without JavaScript: the browser then sends it and opens a result page. */
export function ContactForm() {
  const form = useRef<HTMLFormElement>(null)
  const result = useRef<HTMLDivElement>(null)
  const opened = useRef(0)
  const [state, setState] = useState<'open' | 'sending' | 'sent' | 'failed'>('open')
  const [errors, setErrors] = useState<ContactErrors>({})

  useEffect(() => {
    opened.current = Date.now()
    // From here on our own messages replace the ones of the browser
    if (form.current) form.current.noValidate = true
  }, [])

  useEffect(() => {
    if (state === 'sent' || state === 'failed') result.current?.focus()
  }, [state])

  const read = () => Object.fromEntries(new FormData(form.current ?? undefined))

  const showErrors = (found: ContactErrors) => {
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
    const checked = await loadRules().then(({ checkContact }) => checkContact(values)).catch(() => null)
    if (checked && 'errors' in checked) {
      setState('open')
      showErrors(checked.errors)
      return
    }
    setErrors({})
    const answer = await send({ ...values, elapsed: Date.now() - opened.current })
    setState(answer.status === 'invalid' ? 'open' : answer.status)
    if (answer.status === 'invalid') showErrors(answer.errors)
  }

  /** A field that was wrong is checked again while it is being corrected. */
  const recheck = async (event: FormEvent<HTMLFormElement>) => {
    const { name } = event.target as HTMLInputElement
    if (!(name in errors)) return
    const { checkContact } = await loadRules()
    const checked = checkContact(read())
    const error = 'errors' in checked ? checked.errors[name as ContactField] : undefined
    setErrors(({ [name as ContactField]: _, ...others }) => (error ? { ...others, [name]: error } : others))
  }

  const field = (name: ContactField) => ({
    id: `contact-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  })

  if (state === 'sent')
    return (
      <div ref={result} className={styles.sent} role="status" tabIndex={-1}>
        <CircleCheck size={40} strokeWidth={1.8} aria-hidden="true" />
        <h3>{contactText.sentHeading}</h3>
        <p>{contactText.sentText}</p>
      </div>
    )

  return (
    <form
      ref={form}
      className={styles.form}
      action={contactEndpoint}
      method="post"
      onSubmit={submit}
      onChange={recheck}
      onFocus={() => void loadRules().catch(() => {})}
    >
      <Field name="name" error={errors.name}>
        <input {...field('name')} type="text" autoComplete="name" maxLength={100} />
      </Field>
      <Field name="email" error={errors.email} required>
        <input {...field('email')} type="email" autoComplete="email" maxLength={200} required />
      </Field>
      <Field name="phone" error={errors.phone} required>
        <input {...field('phone')} type="tel" autoComplete="tel" maxLength={30} required />
      </Field>
      <Field name="service" error={errors.service} required>
        <div className={styles.select}>
          <select {...field('service')} defaultValue="" required>
            <option value="" disabled>
              {contactText.chooseService}
            </option>
            {contactServices.map(service => (
              <option key={service}>{service}</option>
            ))}
          </select>
          <ChevronDown size={20} aria-hidden="true" />
        </div>
      </Field>
      <Field name="message" error={errors.message} wide>
        <textarea {...field('message')} rows={4} maxLength={5000} data-lenis-prevent />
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
          <strong>{contactText.failedHeading}</strong>
          <p>{contactText.failedText}</p>
          <DirectContact />
        </div>
      )}
      <div className={cx(styles.wide, styles.foot)}>
        <Button type="submit" arrow={state !== 'sending'} aria-disabled={state === 'sending'}>
          {state === 'sending' ? contactText.sending : contactText.button}
        </Button>
        <p>
          {contactText.privacyBefore} <a href={pageHref(routes.privacyPolicy)}>{contactText.privacyLink}</a>.
        </p>
      </div>
    </form>
  )
}
