
import { useState } from 'react'
import './App.css'
import { NotesProvider } from './context/NotesContext'
import { Sidebar } from './components/Sidebar'
import { Navbar } from './components/Navbar'
import { NoteModal } from './components/NoteModal'
import { Dashboard } from './pages/Dashboard'
import { Pinned } from './pages/Pinned'
import { Archive } from './pages/Archive'
import { Trash } from './pages/Trash'
import { TagsPage } from './pages/TagsPage'
import { useNotes } from './context/NotesContext'
import type { Note } from './types'

function Content() {
  const { activePage, setSelectedTag } = useNotes()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [noteToEdit, setNoteToEdit] = useState<Note | null>(null)
  const { addNote, updateNote } = useNotes()

  const handleOpenCreate = () => {
    setSelectedTag(null)
    setNoteToEdit(null)
    setIsModalOpen(true)
  }

  const handleEditNote = (note: Note) => {
    setNoteToEdit(note)
    setIsModalOpen(true)
  }

  const handleSaveNote = (note: Note) => {
    if (noteToEdit) {
      updateNote(note)
      return
    }

    const { title, content, tags, priority, color } = note
    addNote({ title, content, tags, priority, color })
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-white text-rose-900 dark:bg-rose-50 dark:text-rose-900">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-105 bg-linear-to-br from-rose-200/60 via-pink-100/50 to-white blur-3xl" />
      <div className="pointer-events-none absolute right-30 top-28 h-72 w-72 rounded-full bg-rose-200/30 blur-3xl" />
      <div className="mx-auto flex min-h-screen w-full max-w-400 gap-6 px-4 py-6 md:px-8">
        <Sidebar />
        <main className="flex-1">
          <Navbar onCreateNote={handleOpenCreate} />
          <div className="space-y-6">
            {activePage === 'all' && <Dashboard onEditNote={handleEditNote} />}
            {activePage === 'pinned' && <Pinned onEditNote={handleEditNote} />}
            {activePage === 'archive' && <Archive onEditNote={handleEditNote} />}
            {activePage === 'trash' && <Trash onEditNote={handleEditNote} />}
            {activePage === 'tags' && <TagsPage onEditNote={handleEditNote} />}
          </div>
        </main>
      </div>

      <NoteModal
        isOpen={isModalOpen}
        noteToEdit={noteToEdit}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveNote}
      />
    </div>
  )
}

function App() {
  return (
    <NotesProvider>
      <Content />
    </NotesProvider>
  )
}

export default App
