import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '@/App'
import { setAdapter } from '@/api'
import type { StoreApi } from '@/api/adapters/types'
import { createMockAdapter } from '@/mocks/mockAdapter'

export function installMockAdapter(overrides: Partial<StoreApi> = {}): StoreApi {
  const adapter = { ...createMockAdapter({ latencyMs: 0 }), ...overrides }
  setAdapter(adapter)
  return adapter
}

/** Renders the full application at a route, backed by the mock adapter (no latency). */
export function renderApp(path = '/', overrides: Partial<StoreApi> = {}) {
  installMockAdapter(overrides)
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}
