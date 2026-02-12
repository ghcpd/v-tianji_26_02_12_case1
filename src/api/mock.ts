const MOCK_ITEMS = [
  { id: '1', label: 'First', meta: { version: 1 } },
  { id: '2', label: 'Second', meta: { version: 2 } },
]

export async function mockGet(path: string): Promise<unknown> {
  if (path.endsWith('/items')) return MOCK_ITEMS
  const id = path.split('/').pop()
  const item = MOCK_ITEMS.find((i) => i.id === id)
  return item ?? MOCK_ITEMS
}
