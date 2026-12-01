import { createContext, useContext } from 'react'
import type { Category } from '@/types'

export interface CategoriesValue {
  categories: Category[]
  bySlug: Record<string, Category>
  loading: boolean
  error: unknown
  reload: () => void
}

export const CategoriesContext = createContext<CategoriesValue>({
  categories: [],
  bySlug: {},
  loading: false,
  error: undefined,
  reload: () => undefined,
})

export function useCategories(): CategoriesValue {
  return useContext(CategoriesContext)
}
