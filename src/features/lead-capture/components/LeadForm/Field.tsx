import { ChevronDown, CircleAlert } from 'lucide-react'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './LeadForm.module.css'

/** What a form gives its fields: the id of each one and what is wrong with it. */
export interface FieldState {
  idOf: (name: string) => string
  errors: Partial<Record<string, string>>
}

interface FieldProps {
  name: string
  label: string
  /** What the field takes, in small letters under it. */
  hint?: string
  state: FieldState
  required?: boolean
  wide?: boolean
  /** The input; it gets what connects it with its label and its error. */
  children: (input: { id: string; name: string; required?: boolean; 'aria-invalid'?: true; 'aria-describedby'?: string }) => ReactNode
}

/** A label, an input and, when it is wrong, what to change. */
export function Field({ name, label, hint, state, required, wide, children }: FieldProps) {
  const id = state.idOf(name)
  const error = state.errors[name]
  const described = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ')
  return (
    <div className={cx(styles.field, wide && styles.wide)}>
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children({
        id,
        name,
        required,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': described || undefined,
      })}
      {hint && (
        <p id={`${id}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          <CircleAlert size={17} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

/** A list to choose from; nothing is chosen at the start. */
export function Select({ choose, options, ...props }: { choose: string; options: readonly string[] } & ComponentPropsWithRef<'select'>) {
  return (
    <div className={styles.select}>
      <select {...props} defaultValue="">
        <option value="" disabled>
          {choose}
        </option>
        {options.map(option => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <ChevronDown size={20} aria-hidden="true" />
    </div>
  )
}
