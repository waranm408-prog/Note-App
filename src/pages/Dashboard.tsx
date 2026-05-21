import { TagFilter } from '../components/TagFilter'
import { NoteCard } from '../components/NoteCard'
import { useNotes } from '../context/NotesContext'
import type { Note } from '../types'

interface DashboardProps {
  onEditNote: (note: Note) => void
}

export function Dashboard({ onEditNote }: DashboardProps) {
  const { filteredNotes, pinnedNotes, notes, togglePin, toggleArchive, moveToTrash, selectedTag } = useNotes()

  return (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[1.25fr_0.9fr]">
        <div className="space-y-6 rounded-4xl border border-white/10 bg-white/10 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-4xl bg-linear-to-br from-slate-900/95 via-slate-800/90 to-slate-950/95 p-5 text-white shadow-xl shadow-slate-950/20">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">All notes</p>
              <p className="mt-4 text-4xl font-semibold">{filteredNotes.length}</p>
              <p className="mt-2 text-sm text-slate-400">Organize your ideas across the app.</p>
            </div>
            <div className="rounded-4xl bg-linear-to-br from-violet-500 to-sky-500 p-5 text-white shadow-xl shadow-slate-950/20">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-200">Pinned</p>
              <p className="mt-4 text-4xl font-semibold">{pinnedNotes.length}</p>
              <p className="mt-2 text-sm text-slate-200">Keep the most important notes visible.</p>
            </div>
            <div className="rounded-4xl bg-linear-to-br from-rose-500 to-orange-400 p-5 text-white shadow-xl shadow-slate-950/20">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-200">Archived</p>
              <p className="mt-4 text-4xl font-semibold">{notes.filter((note) => note.archived && !note.trashed).length}</p>
              <p className="mt-2 text-sm text-slate-200">Store ideas for later review.</p>
            </div>
            <div className="rounded-4xl bg-linear-to-br from-slate-700 to-slate-900 p-5 text-white shadow-xl shadow-slate-950/20">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Tags</p>
              <p className="mt-4 text-4xl font-semibold">{selectedTag ?? 'All'}</p>
              <p className="mt-2 text-sm text-slate-400">Filter quickly with categories.</p>
            </div>
          </div>

          <div className="grid gap-5 xl:grid-cols-[1.3fr_0.9fr]">
            <div className="rounded-4xl border border-white/10 bg-slate-950/70 p-6 shadow-xl shadow-slate-950/20">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Your projects</p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">Workspace overview</h2>
                </div>
                <span className="rounded-full bg-slate-800/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-300">Updated now</span>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.8rem] bg-slate-900/80 p-5 text-white">
                  <p className="text-sm text-slate-400">Design sprint</p>
                  <h3 className="mt-3 text-lg font-semibold">Project planning</h3>
                  <p className="mt-2 text-sm text-slate-400">12 tasks active</p>
                </div>
                <div className="rounded-[1.8rem] bg-slate-900/80 p-5 text-white">
                  <p className="text-sm text-slate-400">Product launch</p>
                  <h3 className="mt-3 text-lg font-semibold">Launch checklist</h3>
                  <p className="mt-2 text-sm text-slate-400">5 tasks completed</p>
                </div>
              </div>
            </div>
            <TagFilter />
          </div>
        </div>

        <div className="space-y-6 rounded-4xl border border-white/10 bg-white/10 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Tasks for today</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Focus list</h2>
            </div>
            <button className="rounded-3xl bg-slate-900/80 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">View all</button>
          </div>
          <div className="space-y-4">
            {filteredNotes.slice(0, 4).map((note) => (
              <div key={note.id} className="rounded-4xl border border-white/10 bg-slate-900/80 p-4 text-slate-200">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-white">{note.title}</p>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300">{note.priority}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-400">{note.content.slice(0, 80)}...</p>
              </div>
            ))}
          </div>

          <div className="rounded-4xl border border-white/10 bg-slate-900/80 p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Timeline view</p>
              <span className="text-xs text-slate-400">Weekly</span>
            </div>
            <div className="mt-6 space-y-3">
              <div className="rounded-4xl bg-slate-950/80 p-4">
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>Mon</span>
                  <span>Design review</span>
                </div>
              </div>
              <div className="rounded-[1.8rem] bg-slate-950/80 p-4">
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>Wed</span>
                  <span>Create notes UI</span>
                </div>
              </div>
              <div className="rounded-[1.8rem] bg-slate-950/80 p-4">
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>Fri</span>
                  <span>Archive cleanup</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {selectedTag ? (
        <div className="rounded-4xl border border-emerald-500/20 bg-emerald-500/10 p-6 text-slate-100">
          Viewing notes tagged with <span className="font-semibold text-white">{selectedTag}</span>
        </div>
      ) : null}

      <section className="space-y-6">
        {pinnedNotes.length > 0 ? (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Pinned Notes</h3>
              <p className="text-sm text-slate-400">Fast access to important items</p>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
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
          </div>
        ) : null}

        <div>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">All Notes</h3>
            <p className="text-sm text-slate-400">Organize with tags, colors and priorities</p>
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
            <div className="rounded-4xl border border-dashed border-slate-700 bg-slate-950/70 p-10 text-center text-slate-400">
              <p className="text-lg font-semibold text-white">No notes found yet</p>
              <p className="mt-3 text-sm">Add a new note or clear filters to see all saved notes.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
