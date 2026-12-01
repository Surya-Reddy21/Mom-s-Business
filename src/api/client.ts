import { config } from '@/config/env'
import { ApiError } from './errors'

export interface RequestOptions {
  method?: 'GET' | 'POST'
  query?: Record<string, string | number | boolean | undefined>
  body?: unknown
  timeoutMs?: number
  signal?: AbortSignal
}

function buildUrl(path: string, query: RequestOptions['query']): string {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== '') params.set(key, String(value))
  }
  const queryString = params.toString()
  return `${config.apiBaseUrl}${path}${queryString ? `?${queryString}` : ''}`
}

async function readMessage(response: Response): Promise<string> {
  try {
    const data: unknown = await response.json()
    if (data && typeof data === 'object' && 'message' in data && typeof data.message === 'string') return data.message
  } catch {
    // The body is optional; fall back to a generic message.
  }
  return ''
}

/** The only place in the app that calls fetch. */
export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  if (!config.apiBaseUrl) {
    throw new ApiError('config', 'VITE_API_BASE_URL is not set')
  }

  const controller = new AbortController()
  const timeoutMs = options.timeoutMs ?? config.apiTimeoutMs
  let timedOut = false
  const timer = setTimeout(() => {
    timedOut = true
    controller.abort()
  }, timeoutMs)
  const forwardAbort = () => controller.abort()
  options.signal?.addEventListener('abort', forwardAbort)
  if (options.signal?.aborted) controller.abort()

  try {
    let response: Response
    try {
      response = await fetch(buildUrl(path, options.query), {
        method: options.method ?? 'GET',
        headers: {
          Accept: 'application/json',
          ...(options.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        },
        body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
        signal: controller.signal,
        credentials: 'omit',
      })
    } catch (error) {
      if (timedOut) throw new ApiError('timeout', 'Request timed out')
      if (controller.signal.aborted || (error instanceof DOMException && error.name === 'AbortError')) {
        throw new ApiError('aborted', 'Request cancelled')
      }
      throw new ApiError('network', 'Network request failed')
    }

    if (!response.ok) {
      throw new ApiError('http', await readMessage(response), response.status)
    }

    try {
      return (await response.json()) as T
    } catch {
      throw new ApiError('parse', 'Response was not valid JSON')
    }
  } finally {
    clearTimeout(timer)
    options.signal?.removeEventListener('abort', forwardAbort)
  }
}
