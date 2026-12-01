import type { ReactNode } from 'react'

export const inputClass =
  'w-full rounded-xl border border-parchment bg-white px-4 py-3 text-base text-ink placeholder:text-ink-soft/60 aria-[invalid=true]:border-maroon-600'

interface FieldProps {
  id: string
  label: string
  error?: string
  hint?: string
  optional?: boolean
  children: (props: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string }) => ReactNode
}

export function Field({ id, label, error, hint, optional, children }: FieldProps) {
  const describedBy = [error ? `${id}-error` : '', hint ? `${id}-hint` : ''].filter(Boolean).join(' ') || undefined
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
        {optional && <span className="ml-1 font-normal text-ink-soft">(optional)</span>}
      </label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': describedBy })}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-ink-soft">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm font-medium text-maroon-700">
          {error}
        </p>
      )}
    </div>
  )
}

/** Outcome panel shared by forms. Never claims success unless the backend stored the submission. */
export function SubmissionNotice({
  persisted,
  message,
  onReset,
  resetLabel,
}: {
  persisted: boolean
  message: string
  onReset: () => void
  resetLabel: string
}) {
  return (
    <div
      role="status"
      className={`rounded-2xl border p-6 ${persisted ? 'border-leaf-700/30 bg-leaf-100' : 'border-gold-300 bg-gold-100'}`}
    >
      <h3 className="font-display text-2xl text-maroon-800">{persisted ? 'Thank you!' : 'Demo mode: nothing was saved'}</h3>
      <p className="mt-2 text-ink">{message}</p>
      <button type="button" onClick={onReset} className="mt-4 text-sm font-semibold text-maroon-700 underline underline-offset-4">
        {resetLabel}
      </button>
    </div>
  )
}
