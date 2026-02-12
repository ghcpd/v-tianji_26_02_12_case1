import { useResource } from '../hooks/useResource'
import { formatDisplay } from '../utils/formatters'

interface DetailViewProps {
  id: string | null
}

export function DetailView({ id }: DetailViewProps) {
  const { data, loading, refresh } = useResource(id)

  if (loading) return <p>Loading...</p>
  if (data === null) return <p>No data</p>

  const single = Array.isArray(data) ? data[0] : data
  if (!single || typeof single !== 'object') return <p>Invalid</p>

  return (
    <div>
      <p>{formatDisplay(single)}</p>
      <button type="button" onClick={refresh}>
        Reload
      </button>
    </div>
  )
}
