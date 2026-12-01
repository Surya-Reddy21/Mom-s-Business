import { config } from '@/config/env'
import type { StoreApi } from './types'
import { createRealAdapter } from './realAdapter'

let adapter: Promise<StoreApi> | undefined

/** Resolves the adapter once. Mock data is code-split and only loaded in mock mode. */
export function getAdapter(): Promise<StoreApi> {
  adapter ??=
    config.apiMode === 'real'
      ? Promise.resolve(createRealAdapter())
      : import('@/mocks/mockAdapter').then((module) => module.createMockAdapter({ latencyMs: config.mockLatencyMs }))
  return adapter
}

/** Test hook: replace (or reset with undefined) the adapter. */
export function setAdapter(next: StoreApi | undefined): void {
  adapter = next ? Promise.resolve(next) : undefined
}
