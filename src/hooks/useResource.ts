import { useState, useEffect, useCallback } from 'react'
import { getItem, getList } from '../api/client'
import type { RecordItem, ListPayload } from '../types'

export function useResource(id: string | null) {
  const [data, setData] = useState<RecordItem | ListPayload | null>(null)
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    if (id === null || id === '') {
      const out = await getList()
      setData(out)
    } else {
      const out = await getItem(id)
      setData(out.length === 1 ? out[0] : out)
    }
    setLoading(false)
  }, [id])

  useEffect(() => {
    setLoading(true)
    load()
  }, [load])

  return { data, loading, refresh: load }
}
