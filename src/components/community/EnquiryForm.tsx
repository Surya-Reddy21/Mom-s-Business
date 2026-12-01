import { Send } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { describeError, submitEnquiry } from '@/api'
import { Button } from '@/components/common/Button'
import type { EnquiryInput, SubmissionReceipt } from '@/types'
import { validateEnquiry } from '@/utils/validation'
import type { FieldErrors } from '@/utils/validation'
import { Field, SubmissionNotice, inputClass } from './formParts'

const EMPTY: EnquiryInput = { name: '', phone: '', message: '' }

export function EnquiryForm() {
  const id = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const controller = useRef<AbortController | undefined>(undefined)
  const [values, setValues] = useState<EnquiryInput>(EMPTY)
  const [errors, setErrors] = useState<FieldErrors<EnquiryInput>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle')
  const [receipt, setReceipt] = useState<SubmissionReceipt>()
  const [failure, setFailure] = useState<string>()

  useEffect(() => () => controller.current?.abort(), [])

  const set = (key: keyof EnquiryInput) => (value: string) => setValues((previous) => ({ ...previous, [key]: value }))

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    const found = validateEnquiry(values)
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
      setReceipt(await submitEnquiry({ name: values.name.trim(), phone: values.phone.trim(), message: values.message.trim() }, controller.current.signal))
      setStatus('done')
    } catch (error) {
      setFailure(describeError(error))
      setStatus('error')
    }
  }

  if (status === 'done' && receipt) {
    return (
      <SubmissionNotice
        persisted={receipt.persisted}
        message={receipt.message}
        onReset={() => {
          setValues(EMPTY)
          setReceipt(undefined)
          setStatus('idle')
        }}
        resetLabel="Send another enquiry"
      />
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Send an enquiry">
      <Field id={`${id}-name`} label="Your name" error={errors.name}>
        {(props) => <input {...props} autoComplete="name" value={values.name} onChange={(event) => set('name')(event.target.value)} maxLength={100} className={inputClass} />}
      </Field>
      <Field id={`${id}-phone`} label="Mobile number" error={errors.phone} hint="Only used so the store can call you back about this enquiry.">
        {(props) => <input {...props} type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={(event) => set('phone')(event.target.value)} className={inputClass} />}
      </Field>
      <Field id={`${id}-message`} label="Your enquiry" error={errors.message}>
        {(props) => <textarea {...props} rows={4} value={values.message} onChange={(event) => set('message')(event.target.value)} className={inputClass} />}
      </Field>
      {status === 'error' && failure && (
        <p role="alert" className="rounded-xl bg-maroon-50 p-4 text-sm font-medium text-maroon-800">
          {failure}
        </p>
      )}
      <Button type="submit" size="lg" disabled={status === 'submitting'}>
        <Send className="size-4" aria-hidden="true" />
        {status === 'submitting' ? 'Sending\u2026' : status === 'error' ? 'Try again' : 'Send enquiry'}
      </Button>
    </form>
  )
}
