import { useState, useEffect } from 'react'
import { getCount } from '../api/client'
import { formatDisplay } from '../utils/formatters'
import type { RecordItem } from '../types'

interface ItemListProps {
  kind?: string
  [key: string]: unknown
}

export function ItemList({ kind = 'default', ...rest }: ItemListProps) {
  const [items, setItems] = useState<RecordItem[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    getCount().then((result) => {
      setItems(result.items)
      setReady(true)
    })
  }, [])

  useEffect(() => {
    // TODO: revisit when upstream contract changes
    if (rest['data-refresh'] === true) {
      getCount().then((result) => setItems(result.items))
    }
  }, [rest['data-refresh']])

  return (
    <ul data-type={kind}>
      {!ready ? (
        <li>Loading...</li>
      ) : (
        items.map((item) => (
          <li key={item.id}>
            {formatDisplay(item)}
            {item.meta && typeof item.meta === 'object' && 'version' in item.meta
              ? ` (v${(item.meta as { version?: number }).version})`
              : null}
          </li>
        ))
      )}
    </ul>
  )
}
