export type ApiErrorKind = 'config' | 'timeout' | 'network' | 'http' | 'parse' | 'aborted'

export class ApiError extends Error {
  kind: ApiErrorKind
  status?: number

  constructor(kind: ApiErrorKind, message: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.kind = kind
    this.status = status
  }
}

/** Consistent, customer-friendly messages for every failure mode. */
export function describeError(error: unknown): string {
  if (error instanceof ApiError) {
    switch (error.kind) {
      case 'config':
        return 'The store service is not configured yet. Please try again later.'
      case 'timeout':
        return 'The store service took too long to respond. Please try again.'
      case 'network':
        return 'We could not reach the store service. Please check your connection and try again.'
      case 'parse':
        return 'The store service sent an unexpected response. Please try again later.'
      case 'aborted':
        return 'The request was cancelled.'
      case 'http':
        if (error.status === 404) return error.message || 'We could not find what you were looking for.'
        if (error.status === 429) return 'Too many requests right now. Please wait a moment and try again.'
        if (error.status !== undefined && error.status >= 500) return 'The store service is having trouble. Please try again shortly.'
        return error.message || 'Something went wrong. Please try again.'
    }
  }
  return 'Something went wrong. Please try again.'
}

export function isNotFound(error: unknown): boolean {
  return error instanceof ApiError && error.kind === 'http' && error.status === 404
}
