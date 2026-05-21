import { NoteCard } from '../components/NoteCard'
import { useNotes } from '../context/NotesContext'
import type { Note } from '../types'

interface PinnedProps {
  onEditNote: (note: Note) => void
}

export function Pinned({ onEditNote }: PinnedProps) {
  const { pinnedNotes, togglePin, toggleArchive, moveToTrash } = useNotes()

  return (
    <div className="space-y-6">
      <div className="rounded-4xl border border-slate-200 bg-white/90 p-6 shadow-sm shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950/70">
        <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Pinned notes</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Important snippets stay at the top for quick access.</p>
      </div>
      {pinnedNotes.length ? (
        <div className="grid gap-5 xl:grid-cols-2">
          {pinnedNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={onEditNote}
              onPin={togglePin}
              onArchive={toggleArchive}
              onTrash={moveToTrash}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-4xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-slate-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-400">
          <p className="text-lg font-semibold">No pinned notes yet</p>
          <p className="mt-3 text-sm">Pin notes from the dashboard to keep them here.</p>
        </div>
      )}
    </div>
  )
}
