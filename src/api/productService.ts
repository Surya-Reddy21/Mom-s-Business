import type { ProductQuery } from '@/types'
import { getAdapter } from './adapters'

export const listProducts = async (query?: ProductQuery, signal?: AbortSignal) =>
  (await getAdapter()).listProducts(query, signal)

export const getProduct = async (id: string, signal?: AbortSignal) => (await getAdapter()).getProduct(id, signal)
