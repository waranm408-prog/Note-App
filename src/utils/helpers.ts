import type { PriorityType } from '../types'

export const generateId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return Math.random().toString(36).slice(2, 10)
}

export const formatDate = (iso: string) => {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export const colorOptions: string[] = [
  '#fef3c7',
  '#d8b4fe',
  '#a7f3d0',
  '#bfdbfe',
  '#fed7aa',
  '#fda4af',
  '#c7d2fe',
]

export const priorityStyles: Record<PriorityType, string> = {
  Low: 'bg-emerald-100 text-emerald-800',
  Medium: 'bg-amber-100 text-amber-800',
  High: 'bg-rose-100 text-rose-800',
}
