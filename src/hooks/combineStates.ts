import type { ApiState } from './useApi'

/** Combines two request states so a section that needs both can use a single AsyncView. */
export function combineStates<A, B>(a: ApiState<A>, b: ApiState<B>): ApiState<[A, B]> {
  const data = a.data !== undefined && b.data !== undefined ? ([a.data, b.data] as [A, B]) : undefined
  return {
    data,
    error: a.error ?? b.error,
    loading: (a.loading || b.loading) && a.error === undefined && b.error === undefined,
    reload: () => {
      if (a.error !== undefined) a.reload()
      if (b.error !== undefined) b.reload()
    },
  }
}
