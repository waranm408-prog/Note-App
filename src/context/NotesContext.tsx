import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { generateId } from '../utils/helpers'
import type { Note, PageType } from '../types'

interface NotesContextValue {
  notes: Note[]
  tags: string[]
  activePage: PageType
  selectedTag: string | null
  searchQuery: string
  setActivePage: (page: PageType) => void
  setSelectedTag: (tag: string | null) => void
  setSearchQuery: (value: string) => void
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt' | 'pinned' | 'archived' | 'trashed'>) => void
  updateNote: (note: Note) => void
  togglePin: (id: string) => void
  toggleArchive: (id: string) => void
  moveToTrash: (id: string) => void
  restoreFromTrash: (id: string) => void
  deletePermanently: (id: string) => void
  restoreFromArchive: (id: string) => void
  filteredNotes: Note[]
  pinnedNotes: Note[]
  archivedNotes: Note[]
  trashNotes: Note[]
  isSidebarOpen: boolean
  setIsSidebarOpen: (open: boolean) => void
  toggleSidebar: () => void
}

const NotesContext = createContext<NotesContextValue | undefined>(undefined)

const defaultTags = ['Work', 'Personal', 'Study', 'Ideas']

const exampleNotes: Note[] = [
  {
    id: generateId(),
    title: 'Product launch plan',
    content: 'Draft landing page copy, schedule team review, and publish notes for launch prep.',
    tags: ['Work', 'Ideas'],
    priority: 'High',
    color: '#bfdbfe',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    pinned: true,
    archived: false,
    trashed: false,
  },
  {
    id: generateId(),
    title: 'Study roadmap',
    content: 'Finish React hooks section and build the notes dashboard using Tailwind CSS.',
    tags: ['Study', 'Personal'],
    priority: 'Medium',
    color: '#d8b4fe',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    pinned: false,
    archived: false,
    trashed: false,
  },
]

const searchMatches = (note: Note, query: string, tag: string | null) => {
  const normalizedQuery = query.trim().toLowerCase()
  const matchesTag = !tag || note.tags.includes(tag)
  const matchesSearch =
    !normalizedQuery ||
    note.title.toLowerCase().includes(normalizedQuery) ||
    note.content.toLowerCase().includes(normalizedQuery) ||
    note.tags.some((tagValue) => tagValue.toLowerCase().includes(normalizedQuery))

  return matchesTag && matchesSearch
}

export function NotesProvider({ children }: { children: React.ReactNode }) {
  const [notes, setNotes] = useLocalStorage<Note[]>('smart-notes-notes', exampleNotes)
  const [tags, setTags] = useLocalStorage<string[]>('smart-notes-tags', defaultTags)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [activePage, setActivePage] = useState<PageType>('all')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  useEffect(() => {
    if (selectedTag) {
      setActivePage('tags')
    }
  }, [selectedTag])

  const addTags = (incomingTags: string[]) => {
    setTags((current) => Array.from(new Set([...current, ...incomingTags])))
  }

  const addNote = (noteData: Omit<Note, 'id' | 'createdAt' | 'updatedAt' | 'pinned' | 'archived' | 'trashed'>) => {
    const note: Note = {
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      pinned: false,
      archived: false,
      trashed: false,
      ...noteData,
    }

    setNotes((current) => [note, ...current])
    addTags(note.tags)
  }

  const updateNote = (updatedNote: Note) => {
    setNotes((current) =>
      current.map((note) => (note.id === updatedNote.id ? { ...updatedNote, updatedAt: new Date().toISOString() } : note)),
    )
    addTags(updatedNote.tags)
  }

  const togglePin = (id: string) => {
    setNotes((current) =>
      current.map((note) =>
        note.id === id
          ? { ...note, pinned: !note.pinned, archived: note.pinned ? note.archived : false, updatedAt: new Date().toISOString() }
          : note,
      ),
    )
  }

  const toggleArchive = (id: string) => {
    setNotes((current) =>
      current.map((note) =>
        note.id === id
          ? {
              ...note,
              archived: !note.archived,
              pinned: note.archived ? note.pinned : false,
              updatedAt: new Date().toISOString(),
            }
          : note,
      ),
    )
  }

  const moveToTrash = (id: string) => {
    setNotes((current) =>
      current.map((note) =>
        note.id === id
          ? {
              ...note,
              trashed: true,
              pinned: false,
              archived: false,
              updatedAt: new Date().toISOString(),
            }
          : note,
      ),
    )
  }

  const restoreFromTrash = (id: string) => {
    setNotes((current) =>
      current.map((note) =>
        note.id === id ? { ...note, trashed: false, updatedAt: new Date().toISOString() } : note,
      ),
    )
  }

  const deletePermanently = (id: string) => {
    setNotes((current) => current.filter((note) => note.id !== id))
  }

  const restoreFromArchive = (id: string) => {
    setNotes((current) =>
      current.map((note) =>
        note.id === id ? { ...note, archived: false, updatedAt: new Date().toISOString() } : note,
      ),
    )
  }

  const activeNotes = useMemo(
    () => notes.filter((note) => !note.archived && !note.trashed),
    [notes],
  )

  const pinnedNotes = useMemo(
    () => notes.filter((note) => note.pinned && !note.archived && !note.trashed),
    [notes],
  )

  const archivedNotes = useMemo(
    () => notes.filter((note) => note.archived && !note.trashed),
    [notes],
  )

  const trashNotes = useMemo(() => notes.filter((note) => note.trashed), [notes])

  const filteredNotes = useMemo(
    () => activeNotes.filter((note) => searchMatches(note, searchQuery, selectedTag)),
    [activeNotes, searchQuery, selectedTag],
  )

  const pinnedFilteredNotes = useMemo(
    () => pinnedNotes.filter((note) => searchMatches(note, searchQuery, selectedTag)),
    [pinnedNotes, searchQuery, selectedTag],
  )

  const archivedFilteredNotes = useMemo(
    () => archivedNotes.filter((note) => searchMatches(note, searchQuery, selectedTag)),
    [archivedNotes, searchQuery, selectedTag],
  )

  const trashFilteredNotes = useMemo(
    () => trashNotes.filter((note) => searchMatches(note, searchQuery, selectedTag)),
    [trashNotes, searchQuery, selectedTag],
  )

  return (
    <NotesContext.Provider
      value={{
        notes,
        tags,
        activePage,
        selectedTag,
        searchQuery,
        setActivePage,
        setSelectedTag,
        setSearchQuery,
        addNote,
        updateNote,
        togglePin,
        toggleArchive,
        moveToTrash,
        restoreFromTrash,
        deletePermanently,
        restoreFromArchive,
        filteredNotes,
        pinnedNotes: pinnedFilteredNotes,
        archivedNotes: archivedFilteredNotes,
        trashNotes: trashFilteredNotes,
        isSidebarOpen,
        setIsSidebarOpen,
        toggleSidebar: () => setIsSidebarOpen((v) => !v),
      }}
    >
      {children}
    </NotesContext.Provider>
  )
}

export function useNotes() {
  const context = useContext(NotesContext)
  if (!context) {
    throw new Error('useNotes must be used within NotesProvider')
  }
  return context
}
