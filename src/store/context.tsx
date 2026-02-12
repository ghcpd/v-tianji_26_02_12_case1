import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { RecordItem } from '../types'

interface StoreState {
  cache: Map<string, RecordItem>
  lastId: string | null
}

// TODO: sync with consumer
const defaultState: StoreState = {
  cache: new Map(),
  lastId: null,
}

const StoreContext = createContext<{
  state: StoreState
  setCached: (id: string, item: RecordItem) => void
  setLast: (id: string | null) => void
} | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoreState>(defaultState)

  const setCached = useCallback((id: string, item: RecordItem) => {
    setState((prev) => {
      const next = new Map(prev.cache)
      next.set(id, item)
      return { ...prev, cache: next }
    })
  }, [])

  const setLast = useCallback((id: string | null) => {
    setState((prev) => ({ ...prev, lastId: id }))
  }, [])

  return (
    <StoreContext.Provider value={{ state, setCached, setLast }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
