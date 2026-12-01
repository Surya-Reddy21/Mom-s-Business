import type { ReactNode } from 'react'
import type { ApiState } from '@/hooks/useApi'
import { EmptyState, ErrorState, LoadingState } from './States'

interface Props<T> {
  state: ApiState<T>
  children: (data: T) => ReactNode
  isEmpty?: (data: T) => boolean
  emptyTitle?: string
  emptyMessage?: string
  emptyAction?: ReactNode
  loading?: ReactNode
}

/** Renders loading, error (with retry), empty and success states for an API request. */
export function AsyncView<T>({ state, children, isEmpty, emptyTitle = 'Nothing here yet', emptyMessage, emptyAction, loading }: Props<T>) {
  if (state.loading) return <>{loading ?? <LoadingState />}</>
  if (state.error !== undefined || state.data === undefined) return <ErrorState error={state.error} onRetry={state.reload} />
  if (isEmpty?.(state.data)) return <EmptyState title={emptyTitle} message={emptyMessage} action={emptyAction} />
  return <>{children(state.data)}</>
}
