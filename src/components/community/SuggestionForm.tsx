import { Send } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { describeError, submitSuggestion } from '@/api'
import { Button } from '@/components/common/Button'
import type { SubmissionReceipt, SuggestionInput } from '@/types'
import { SUGGESTION_BUDGETS, SUGGESTION_PRODUCT_TYPES, validateSuggestion } from '@/utils/validation'
import type { FieldErrors } from '@/utils/validation'
import { Field, SubmissionNotice, inputClass } from './formParts'

const EMPTY: SuggestionInput = { productType: '', preferredColour: '', preferredDesign: '', approximateBudget: '', message: '' }

type Status = 'idle' | 'submitting' | 'done' | 'error'

export function SuggestionForm() {
  const id = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const controller = useRef<AbortController | undefined>(undefined)
  const [values, setValues] = useState<SuggestionInput>(EMPTY)
  const [errors, setErrors] = useState<FieldErrors<SuggestionInput>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [receipt, setReceipt] = useState<SubmissionReceipt>()
  const [failure, setFailure] = useState<string>()

  useEffect(() => () => controller.current?.abort(), [])

  const set = (key: keyof SuggestionInput) => (value: string) => setValues((previous) => ({ ...previous, [key]: value }))

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    const found = validateSuggestion(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
      return
    }
    controller.current?.abort()
    controller.current = new AbortController()
    setStatus('submitting')
    setFailure(undefined)
    try {
      const result = await submitSuggestion(
        { ...values, preferredColour: values.preferredColour.trim(), preferredDesign: values.preferredDesign.trim(), message: values.message?.trim() || undefined },
        controller.current.signal,
      )
      setReceipt(result)
      setStatus('done')
    } catch (error) {
      setFailure(describeError(error))
      setStatus('error')
    }
  }

  function reset() {
    setValues(EMPTY)
    setErrors({})
    setReceipt(undefined)
    setStatus('idle')
  }

  if (status === 'done' && receipt) {
    return <SubmissionNotice persisted={receipt.persisted} message={receipt.message} onReset={reset} resetLabel="Make another suggestion" />
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Suggest our next collection">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${id}-type`} label="Product type" error={errors.productType}>
          {(props) => (
            <select {...props} value={values.productType} onChange={(event) => set('productType')(event.target.value)} className={inputClass}>
              <option value="">Choose a type</option>
              {SUGGESTION_PRODUCT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field id={`${id}-colour`} label="Preferred colour" error={errors.preferredColour}>
          {(props) => (
            <input {...props} value={values.preferredColour} onChange={(event) => set('preferredColour')(event.target.value)} maxLength={60} placeholder="e.g. Emerald green" className={inputClass} />
          )}
        </Field>
      </div>
      <Field id={`${id}-design`} label="Preferred design" error={errors.preferredDesign} hint="Describe the pattern, border, fabric or style you would love to see.">
        {(props) => (
          <input {...props} value={values.preferredDesign} onChange={(event) => set('preferredDesign')(event.target.value)} maxLength={140} placeholder="e.g. Silk saree with a wide gold border" className={inputClass} />
        )}
      </Field>
      <Field id={`${id}-budget`} label="Approximate budget" error={errors.approximateBudget}>
        {(props) => (
          <select {...props} value={values.approximateBudget} onChange={(event) => set('approximateBudget')(event.target.value)} className={inputClass}>
            <option value="">Choose a budget</option>
            {SUGGESTION_BUDGETS.map((budget) => (
              <option key={budget.value} value={budget.value}>
                {budget.label}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field id={`${id}-message`} label="Anything else we should know?" optional error={errors.message} hint={`${(values.message ?? '').length}/500 characters`}>
        {(props) => (
          <textarea {...props} value={values.message} onChange={(event) => set('message')(event.target.value)} rows={4} className={inputClass} />
        )}
      </Field>

      <p className="text-sm text-ink-soft">We do not ask for your name or contact details here, so your suggestion stays anonymous.</p>

      {status === 'error' && failure && (
        <p role="alert" className="rounded-xl bg-maroon-50 p-4 text-sm font-medium text-maroon-800">
          {failure}
        </p>
      )}

      <Button type="submit" size="lg" disabled={status === 'submitting'}>
        <Send className="size-4" aria-hidden="true" />
        {status === 'submitting' ? 'Sending\u2026' : status === 'error' ? 'Try again' : 'Send suggestion'}
      </Button>
    </form>
  )
}
