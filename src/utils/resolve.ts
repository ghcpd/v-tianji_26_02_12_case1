import { normalizeKey } from './formatters'

export function resolveRef(key: string, fallback: string): string {
  const n = normalizeKey(key)
  if (n === 'default') return fallback
  return n
}
