import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

async function loadClient() {
  vi.resetModules()
  return {
    client: await import('./client'),
    errors: await import('./errors'),
  }
}

type ApiErr = import('./errors').ApiError

beforeEach(() => {
  vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com/')
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

const jsonResponse = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status })

describe('API client', () => {
  it('builds URLs from the configured base and query, and returns parsed JSON', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ items: [], total: 0 }))
    vi.stubGlobal('fetch', fetchMock)
    const { client } = await loadClient()
    const result = await client.request('/api/products', { query: { category: 'kurtis', limit: 4, featured: undefined } })
    expect(result).toEqual({ items: [], total: 0 })
    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe('https://api.example.com/api/products?category=kurtis&limit=4')
    expect(init.credentials).toBe('omit')
  })

  it('sends JSON bodies for POST requests', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ persisted: true, message: 'ok' }))
    vi.stubGlobal('fetch', fetchMock)
    const { client } = await loadClient()
    await client.request('/api/polls/p1/votes', { method: 'POST', body: { optionId: 'a' } })
    const init = fetchMock.mock.calls[0][1]
    expect(init.method).toBe('POST')
    expect(init.body).toBe('{"optionId":"a"}')
    expect(init.headers['Content-Type']).toBe('application/json')
  })

  it('reports a timeout when the server is too slow', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn((_url: string, init: RequestInit) => new Promise((_resolve, reject) => init.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError'))))),
    )
    const { client, errors } = await loadClient()
    const failure = await client.request('/api/products', { timeoutMs: 15 }).catch((error: unknown) => error)
    expect(failure).toBeInstanceOf(errors.ApiError)
    expect((failure as InstanceType<typeof errors.ApiError>).kind).toBe('timeout')
  })

  it('reports a network failure', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))
    const { client } = await loadClient()
    const failure = await client.request('/api/products').catch((error: unknown) => error)
    expect((failure as ApiErr).kind).toBe('network')
  })

  it('maps HTTP failures and keeps the status', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({ message: 'Nope' }, 429)))
    const { client, errors } = await loadClient()
    const failure = (await client.request('/api/suggestions', { method: 'POST', body: {} }).catch((error: unknown) => error)) as InstanceType<typeof errors.ApiError>
    expect(failure.kind).toBe('http')
    expect(failure.status).toBe(429)
    expect(errors.describeError(failure)).toMatch(/too many requests/i)
  })

  it('reports invalid JSON', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('<html>', { status: 200 })))
    const { client } = await loadClient()
    const failure = await client.request('/api/products').catch((error: unknown) => error)
    expect((failure as ApiErr).kind).toBe('parse')
  })

  it('lets callers cancel a request', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn((_url: string, init: RequestInit) => new Promise((_resolve, reject) => init.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError'))))),
    )
    const { client } = await loadClient()
    const controller = new AbortController()
    const pending = client.request('/api/products', { signal: controller.signal }).catch((error: unknown) => error)
    controller.abort()
    expect(((await pending) as ApiErr).kind).toBe('aborted')
  })

  it('fails clearly when no API base URL is configured', async () => {
    vi.stubEnv('VITE_API_BASE_URL', '')
    const { client } = await loadClient()
    const failure = await client.request('/api/products').catch((error: unknown) => error)
    expect((failure as ApiErr).kind).toBe('config')
  })
})
