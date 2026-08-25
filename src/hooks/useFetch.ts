import { useCallback, useEffect, useState } from 'react'

export type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error }

export interface UseFetchResult<T> {
  state: AsyncState<T>
  refetch: () => void
}

export function useFetch<T>(fetcher: () => Promise<T>): UseFetchResult<T> {
  const [state, setState] = useState<AsyncState<T>>({ status: 'idle' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    setState({ status: 'loading' })

    fetcher()
      .then((data) => {
        if (!cancelled) {
          setState({ status: 'success', data })
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setState({ status: 'error', error: toError(error) })
        }
      })

    return () => {
      cancelled = true
    }
  }, [fetcher, attempt])

  const refetch = useCallback(() => {
    setAttempt((value) => value + 1)
  }, [])

  return { state, refetch }
}

function toError(value: unknown): Error {
  if (value instanceof Error) return value
  if (typeof value === 'string') return new Error(value)
  return new Error('Something went wrong')
}