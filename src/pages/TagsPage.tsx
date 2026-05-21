import { NoteCard } from '../components/NoteCard'
import { TagFilter } from '../components/TagFilter'
import { useNotes } from '../context/NotesContext'
import type { Note } from '../types'

interface TagsPageProps {
  onEditNote: (note: Note) => void
}

export function TagsPage({ onEditNote }: TagsPageProps) {
  const { filteredNotes, selectedTag, togglePin, toggleArchive, moveToTrash } = useNotes()

  return (
    <div className="space-y-8">
      <div className="rounded-4xl border border-slate-200 bg-white/90 p-6 shadow-sm shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950/70">
        <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Tags</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Browse notes by categories and group your ideas visually.</p>
      </div>
      <TagFilter />
      <section className="space-y-5">
        <div className="rounded-4xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/70">
          <p className="text-sm text-slate-500 dark:text-slate-400">Current tag</p>
          <h3 className="mt-3 text-2xl font-semibold text-slate-950 dark:text-white">{selectedTag ?? 'All categories'}</h3>
        </div>

        {filteredNotes.length ? (
          <div className="grid gap-5 xl:grid-cols-2">
            {filteredNotes.map((note) => (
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
            <p className="text-lg font-semibold">No matching notes</p>
            <p className="mt-3 text-sm">Try another tag or add new notes to this category.</p>
          </div>
        )}
      </section>
    </div>
  )
}
