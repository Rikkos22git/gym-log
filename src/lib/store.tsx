import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { StoreData } from './types'
import { loadData, saveData } from './storage'

interface StoreApi {
  data: StoreData
  /** Apply a pure transition; the result is persisted immediately. */
  update: (fn: (data: StoreData) => StoreData) => void
  /** False after the browser refused a save (storage full or blocked). */
  saved: boolean
}

const StoreContext = createContext<StoreApi | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<StoreData>(loadData)
  const [saved, setSaved] = useState(true)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    setSaved(saveData(data))
  }, [data])

  const update = useCallback((fn: (d: StoreData) => StoreData) => setData((d) => fn(d)), [])

  return <StoreContext.Provider value={{ data, update, saved }}>{children}</StoreContext.Provider>
}

export function useStore(): StoreApi {
  const api = useContext(StoreContext)
  if (!api) throw new Error('useStore must be used inside StoreProvider')
  return api
}
