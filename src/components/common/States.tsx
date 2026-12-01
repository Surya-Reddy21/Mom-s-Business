import { AlertTriangle, Loader2, SearchX } from 'lucide-react'
import type { ReactNode } from 'react'
import { describeError } from '@/api/errors'
import { Button } from './Button'

export function LoadingState({ label = 'Loading\u2026' }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="flex items-center justify-center gap-3 py-16 text-ink-soft">
      <Loader2 className="size-5 animate-spin motion-reduce:animate-none" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}

export function ErrorState({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  return (
    <div role="alert" className="mx-auto max-w-md rounded-2xl border border-maroon-200 bg-maroon-50 p-6 text-center">
      <AlertTriangle className="mx-auto mb-3 size-7 text-maroon-700" aria-hidden="true" />
      <p className="font-medium text-maroon-900">{describeError(error)}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" className="mt-4" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  )
}

export function EmptyState({
  title,
  message,
  action,
  pageLevel,
}: {
  title: string
  message?: string
  action?: ReactNode
  /** Use when the empty state is the whole page, so it carries the page's h1. */
  pageLevel?: boolean
}) {
  const Heading = pageLevel ? 'h1' : 'h3'
  return (
    <div className="mx-auto max-w-md py-14 text-center">
      <SearchX className="mx-auto mb-3 size-8 text-gold-600" aria-hidden="true" />
      <Heading className="font-display text-2xl text-maroon-800">{title}</Heading>
      {message && <p className="mt-2 text-ink-soft">{message}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div role="status" aria-live="polite" aria-label="Loading products">
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <li key={index}>
            <div className="aspect-[3/4] animate-pulse rounded-2xl bg-parchment motion-reduce:animate-none" />
            <div className="mt-3 h-3 w-1/3 animate-pulse rounded bg-parchment motion-reduce:animate-none" />
            <div className="mt-2 h-4 w-4/5 animate-pulse rounded bg-parchment motion-reduce:animate-none" />
          </li>
        ))}
      </ul>
      <span className="sr-only">{'Loading products\u2026'}</span>
    </div>
  )
}
