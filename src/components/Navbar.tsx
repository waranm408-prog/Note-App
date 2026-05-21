import {  Plus, Menu } from 'lucide-react'
import { useNotes } from '../context/NotesContext'
import { SearchBar } from './SearchBar'

interface NavbarProps {
  onCreateNote: () => void
}

export function Navbar({ onCreateNote }: NavbarProps) {
  const { searchQuery, setSearchQuery, toggleSidebar } = useNotes()

  return (
    <header className="mb-6 space-y-6">
      <div className="rounded-4xl border border-rose-200/80 bg-white/95 p-6 shadow-2xl shadow-rose-200/30 backdrop-blur-xl">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-start gap-4">
            <button
              type="button"
              onClick={() => toggleSidebar()}
              className="inline-flex items-center justify-center rounded-lg bg-rose-500 p-2 text-white md:hidden"
            >
              <Menu size={18} />
            </button>
            <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.35em] text-rose-500">Good morning, Amy!</p>
            <h1 className="mt-3 text-4xl font-semibold text-rose-900">Welcome back to your notes dashboard</h1>
            <p className="mt-3 max-w-xl text-sm leading-7 text-rose-500">
              Track your notes, pin the most important ideas, and organize everything with tags and categories.
            </p>
          </div>
          </div>

          <div className="flex items-center">
            <button
              type="button"
              onClick={onCreateNote}
              className="inline-flex items-center justify-center gap-2 rounded-3xl bg-linear-to-r from-rose-500 to-fuchsia-400 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-rose-200/40 transition hover:scale-[1.01]"
            >
              <Plus size={18} />
              New note
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-4 xl:grid-cols-[1fr_auto]">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          
        </div>
      </div>
    </header>
  )
}
