import { useNotes } from '../context/NotesContext'

export function TagFilter() {
  const { tags, selectedTag, setSelectedTag, setActivePage } = useNotes()

  return (
    <div className="rounded-3xl border border-rose-200 bg-white/95 p-5 shadow-sm dark:border-rose-200/50 dark:bg-rose-50">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-rose-900">Filter by tag</p>
          <p className="text-xs text-rose-500">Select a category to narrow your notes.</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => {
              setSelectedTag(tag)
              setActivePage('tags')
            }}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              selectedTag === tag
                ? 'bg-rose-500 text-white'
                : 'border border-rose-200 bg-rose-50 text-rose-700 hover:border-rose-300 hover:bg-rose-100'
            }`}
          >
            {tag}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setSelectedTag(null)}
          className="rounded-full border border-dashed border-rose-200 px-3 py-1 text-xs font-semibold text-rose-500 transition hover:border-rose-300 hover:text-rose-700"
        >
          Clear
        </button>
      </div>
    </div>
  )
}
