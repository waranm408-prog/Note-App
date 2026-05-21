import { useEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import { colorOptions } from '../utils/helpers'
import { useNotes } from '../context/NotesContext'
import type { Note } from '../types'

interface NoteModalProps {
  isOpen: boolean
  noteToEdit: Note | null
  onClose: () => void
  onSave: (note: Note) => void
}

export function NoteModal({ isOpen, noteToEdit, onClose, onSave }: NoteModalProps) {
  const { tags } = useNotes()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [noteTags, setNoteTags] = useState('')
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Low')
  const [color, setColor] = useState(colorOptions[0])

  useEffect(() => {
    if (!noteToEdit) {
      setTitle('')
      setContent('')
      setNoteTags('')
      setPriority('Low')
      setColor(colorOptions[0])
      return
    }

    setTitle(noteToEdit.title)
    setContent(noteToEdit.content)
    setNoteTags(noteToEdit.tags.join(', '))
    setPriority(noteToEdit.priority)
    setColor(noteToEdit.color)
  }, [noteToEdit])

  if (!isOpen) {
    return null
  }

  const parsedTags = noteTags
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) {
      return
    }

    const notePayload: Note = {
      id: noteToEdit?.id ?? '',
      title: title.trim(),
      content: content.trim(),
      tags: parsedTags.length ? parsedTags : ['General'],
      priority,
      color,
      createdAt: noteToEdit?.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      pinned: noteToEdit?.pinned ?? false,
      archived: noteToEdit?.archived ?? false,
      trashed: noteToEdit?.trashed ?? false,
    }

    onSave(notePayload)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-3xl overflow-hidden rounded-4xl border border-white/10 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-4 border-b border-slate-200/80 px-8 py-6 dark:border-slate-800">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">{noteToEdit ? 'Edit note' : 'Create note'}</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">Capture your next idea</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-3xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Close
            </button>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Add title, description, tags and priority to organize the note faster.</p>
        </div>

        <div className="space-y-6 px-8 py-6">
          <div className="grid gap-4 lg:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
              <span>Title</span>
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Enter a note title"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-slate-500"
              />
            </label>
            <label className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
              <span>Tags</span>
              <input
                value={noteTags}
                onChange={(event) => setNoteTags(event.target.value)}
                placeholder="e.g. Work, Ideas"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-slate-500"
              />
            </label>
          </div>

          <label className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
            <span>Description</span>
            <textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              rows={5}
              placeholder="Write your note content here"
              className="w-full rounded-4xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-slate-500"
            />
          </label>

          <div className="grid gap-4 lg:grid-cols-3">
            <label className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
              <span>Priority</span>
              <select
                value={priority}
                onChange={(event) => setPriority(event.target.value as 'Low' | 'Medium' | 'High')}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-slate-500"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>
            <div className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
              <p>Background</p>
              <div className="flex flex-wrap gap-2">
                {colorOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setColor(option)}
                    className={`h-10 w-10 rounded-3xl border transition ${
                      color === option ? 'border-slate-900 ring-2 ring-slate-900' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: option }}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
              <span>Saved tags</span>
              <div className="flex flex-wrap gap-2">
                {tags.slice(0, 6).map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setNoteTags((current) => {
                      const next = current.split(',').map((item) => item.trim()).filter(Boolean)
                      if (next.includes(tag)) return current
                      return [...next, tag].join(', ')
                    })}
                    className="rounded-full border border-slate-200 bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="rounded-3xl bg-slate-100 px-5 py-4 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-300">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Tip</p>
              <p className="mt-1">Use commas to separate tags. Save fast with a clear title.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-3xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center gap-2 rounded-3xl bg-linear-to-r from-slate-900 to-slate-700 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-slate-900/20 transition hover:brightness-110"
              >
                <Plus size={18} />
                {noteToEdit ? 'Update note' : 'Add note'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
