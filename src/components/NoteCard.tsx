import { Archive, Edit3, Pin, PinOff, RotateCcw, Trash2 } from 'lucide-react'
import { formatDate, priorityStyles } from '../utils/helpers'
import type { Note } from '../types'

interface NoteCardProps {
  note: Note
  onEdit: (note: Note) => void
  onPin: (id: string) => void
  onArchive: (id: string) => void
  onTrash: (id: string) => void
  onRestore?: (id: string) => void
  onDelete?: (id: string) => void
  onRestoreArchive?: (id: string) => void
}

export function NoteCard({ note, onEdit, onPin, onArchive, onTrash, onRestore, onDelete, onRestoreArchive }: NoteCardProps) {
  return (
    <article className="group relative rounded-4xl border border-slate-200 bg-white/90 p-5 shadow-lg shadow-slate-900/5 transition duration-200 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-950/70">
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onPin(note.id)
        }}
        className="absolute right-4 top-4 rounded-2xl border border-slate-200 bg-white/80 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200"
        aria-label={note.pinned ? 'Unpin note' : 'Pin note'}
      >
        {note.pinned ? <PinOff size={18} /> : <Pin size={18} />}
      </button>

      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">{formatDate(note.createdAt)}</p>
          <h3 className="mt-3 text-xl font-semibold text-slate-950 dark:text-white">{note.title}</h3>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyles[note.priority]}`}>
          {note.priority}
        </span>
      </div>

      <p className="mb-5 min-h-18 text-sm leading-6 text-slate-600 dark:text-slate-300">{note.content}</p>

      <div className="mb-5 flex flex-wrap gap-2">
        {note.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        {!note.trashed && !note.archived ? (
          <>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onArchive(note.id)
              }}
              className="inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200"
            >
              <Archive size={16} />
              Archive
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onTrash(note.id)
              }}
              className="inline-flex items-center gap-2 rounded-3xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-200"
            >
              <Trash2 size={16} />
              Trash
            </button>
          </>
        ) : null}

        {note.archived ? (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onRestoreArchive?.(note.id)
            }}
            className="inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200"
          >
            <RotateCcw size={16} />
            Restore
          </button>
        ) : null}

        {note.trashed ? (
          <>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onRestore?.(note.id)
              }}
              className="inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200"
            >
              <RotateCcw size={16} />
              Restore
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onDelete?.(note.id)
              }}
              className="inline-flex items-center gap-2 rounded-3xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-200"
            >
              <Trash2 size={16} />
              Delete
            </button>
          </>
        ) : null}

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onEdit(note)
          }}
          className="ml-auto inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200"
        >
          <Edit3 size={16} />
          Edit
        </button>
      </div>
    </article>
  )
}
