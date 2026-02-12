export interface RecordItem {
  id: string
  label: string
  meta?: Record<string, unknown>
}

export type ListPayload = RecordItem[]
