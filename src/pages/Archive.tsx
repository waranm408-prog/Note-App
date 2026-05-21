import { NoteCard } from '../components/NoteCard'
import { useNotes } from '../context/NotesContext'
import type { Note } from '../types'

interface ArchiveProps {
  onEditNote: (note: Note) => void
}

export function Archive({ onEditNote }: ArchiveProps) {
  const { archivedNotes, toggleArchive, moveToTrash, restoreFromArchive } = useNotes()

  return (
    <div className="space-y-6">
      <div className="rounded-4xl border border-slate-200 bg-white/90 p-6 shadow-sm shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950/70">
        <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Archive</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Recently archived notes can be restored or permanently moved later.</p>
      </div>
      {archivedNotes.length ? (
        <div className="grid gap-5 xl:grid-cols-2">
          {archivedNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={onEditNote}
              onPin={() => undefined}
              onArchive={toggleArchive}
              onTrash={moveToTrash}
              onRestoreArchive={restoreFromArchive}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-4xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-slate-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-400">
          <p className="text-lg font-semibold">Archive is empty</p>
          <p className="mt-3 text-sm">Archive notes you no longer need in your main dashboard.</p>
        </div>
      )}
    </div>
  )
}
