import { useMemo } from 'react'
import type { ReactNode } from 'react'
import { listCategories } from '@/api'
import { CategoriesContext } from '@/hooks/categoriesContext'
import { useApi } from '@/hooks/useApi'

export function CategoriesProvider({ children }: { children: ReactNode }) {
  const state = useApi('categories', (signal) => listCategories(signal))
  const value = useMemo(() => {
    const categories = state.data?.items ?? []
    return {
      categories,
      bySlug: Object.fromEntries(categories.map((category) => [category.slug, category])),
      loading: state.loading,
      error: state.error,
      reload: state.reload,
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.data, state.loading, state.error])
  return <CategoriesContext.Provider value={value}>{children}</CategoriesContext.Provider>
}
