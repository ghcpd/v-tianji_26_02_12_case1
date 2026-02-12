import { useState } from 'react'
import { ItemList } from './components/ItemList'
import { DetailView } from './components/DetailView'

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [refreshFlag, setRefreshFlag] = useState(false)

  return (
    <div>
      <h1>Items</h1>
      <ItemList kind="main" data-refresh={refreshFlag} />
      <hr />
      <DetailView id={selectedId} />
      <div>
        <button type="button" onClick={() => setSelectedId('1')}>
          Select 1
        </button>
        <button type="button" onClick={() => setSelectedId(null)}>
          Clear
        </button>
        <button type="button" onClick={() => setRefreshFlag((f) => !f)}>
          Refresh list
        </button>
      </div>
    </div>
  )
}
