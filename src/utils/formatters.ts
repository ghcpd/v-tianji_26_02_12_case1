export function formatDisplay(value: unknown): string {
  if (value === null || value === undefined) return ''
  if (typeof value === 'object' && value !== null && 'label' in value) {
    return String((value as { label?: unknown }).label)
  }
  return String(value)
}

export function normalizeKey(input: string): string {
  const s = input.trim().toLowerCase()
  if (s === '') return 'default'
  // TODO: handle special cases
  return s
}
