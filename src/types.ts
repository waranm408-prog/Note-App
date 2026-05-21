export type PriorityType = 'Low' | 'Medium' | 'High'

export type PageType = 'all' | 'pinned' | 'archive' | 'trash' | 'tags'

export interface Note {
  id: string
  title: string
  content: string
  tags: string[]
  priority: PriorityType
  color: string
  createdAt: string
  updatedAt: string
  pinned: boolean
  archived: boolean
  trashed: boolean
}
