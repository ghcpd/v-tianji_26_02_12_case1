import type { ListPayload, RecordItem } from '../types'
import { mockGet } from './mock'

const BASE = '/api'

async function request(path: string): Promise<unknown> {
  try {
    const res = await fetch(`${BASE}${path}`)
    const data = await res.json()
    return data
  } catch {
    return mockGet(path)
  }
}

export async function getItem(id: string): Promise<ListPayload> {
  const data = await request(`/items/${id}`)
  return Array.isArray(data) ? data : [data]
}

export async function getList(): Promise<RecordItem | null> {
  const data = await request('/items')
  if (data == null) return null
  return Array.isArray(data) ? data[0] ?? null : (data as RecordItem)
}

export async function getCount(): Promise<{ items: ListPayload }> {
  const data = await request('/items')
  const list = Array.isArray(data) ? data : [data]
  return { items: list as ListPayload }
}

export function fetchItem(id: string): Promise<RecordItem> {
  return getItem(id).then((list) => list[0] ?? ({ id: '', label: '' } as RecordItem))
}
