import { useEffect, useRef, useState } from 'react'

export interface ApiState<T> {
  data: T | undefined
  error: unknown
  loading: boolean
  reload: () => void
}

interface Settled<T> {
  token: string
  data?: T
  error?: unknown
}

/**
 * Loads data through the API layer. `key` must change whenever the request inputs change,
 * which restarts the request and cancels the previous one.
 */
export function useApi<T>(key: string, fetcher: (signal: AbortSignal) => Promise<T>): ApiState<T> {
  const [attempt, setAttempt] = useState(0)
  const [settled, setSettled] = useState<Settled<T>>()
  const fetcherRef = useRef(fetcher)

  useEffect(() => {
    fetcherRef.current = fetcher
  })

  const token = `${key}#${attempt}`

  useEffect(() => {
    const controller = new AbortController()
    fetcherRef
      .current(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setSettled({ token, data })
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setSettled({ token, error })
      })
    return () => controller.abort()
  }, [token])

  const current = settled?.token === token ? settled : undefined
  return {
    data: current?.data,
    error: current?.error,
    loading: current === undefined,
    reload: () => setAttempt((value) => value + 1),
  }
}
