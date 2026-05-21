import { Archive, BookOpen, Home, Star, Trash2, Tag } from 'lucide-react'
import { useNotes } from '../context/NotesContext'

const menuItems = [
  { key: 'all', label: 'All Notes', Icon: Home },
  { key: 'pinned', label: 'Pinned', Icon: Star },
  { key: 'archive', label: 'Archived', Icon: Archive },
  { key: 'trash', label: 'Trash', Icon: Trash2 },
  { key: 'tags', label: 'Tags', Icon: Tag },
] as const

export function Sidebar() {
  const { activePage, setActivePage, tags, setSelectedTag, isSidebarOpen, setIsSidebarOpen } = useNotes()

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/30 transition-opacity md:hidden ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsSidebarOpen(false)}
      />

      {/* Mobile drawer */}
      <aside
        className={`fixed left-0 top-0 z-50 h-full w-72 transform overflow-auto bg-white/95 p-6 text-rose-900 shadow-2xl transition-transform duration-300 md:hidden ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } dark:bg-rose-50/95 dark:text-rose-900`}
      >
        <div className="mb-8 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-rose-500">Smart Notes</p>
            <h1 className="mt-2 text-2xl font-semibold text-rose-900">Spintask</h1>
          </div>
        </div>

        <nav className="space-y-3">
          {menuItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setSelectedTag(null)
                setActivePage(item.key)
                setIsSidebarOpen(false)
              }}
              className={`group flex w-full items-center justify-between rounded-[1.8rem] px-4 py-4 text-left transition-all duration-200 ${
                activePage === item.key
                  ? 'bg-rose-100 text-rose-900 shadow-lg shadow-rose-200/30'
                  : 'text-rose-600 hover:bg-rose-50 hover:text-rose-900'
              }`}
            >
              <span className="flex items-center gap-3 font-medium">
                <item.Icon size={18} className="text-rose-400 transition duration-200 group-hover:text-rose-700" />
                {item.label}
              </span>
              {item.key === 'tags' ? <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">{tags.length}</span> : null}
            </button>
          ))}
        </nav>
        <div className="mt-8 rounded-4xl border border-rose-200/80 bg-rose-50 p-5 shadow-inner shadow-rose-200/20">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-rose-900">Tag quick access</p>
              <p className="text-xs text-rose-500">Filter notes fast</p>
            </div>
            <Tag size={16} className="text-rose-400" />
          </div>
          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 8).map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setSelectedTag(tag)
                  setActivePage('tags')
                  setIsSidebarOpen(false)
                }}
                className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 transition hover:border-rose-300 hover:bg-rose-100"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden min-h-[calc(100vh-48px)] w-72 shrink-0 overflow-hidden rounded-[2.5rem] border border-rose-200 bg-white/90 p-6 text-rose-900 shadow-2xl shadow-rose-200/40 backdrop-blur-xl md:block dark:bg-rose-50/90 dark:text-rose-900">
      <div className="mb-8 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-rose-500">Smart Notes</p>
          <h1 className="mt-2 text-2xl font-semibold text-rose-900">Spintask</h1>
        </div>
        <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-linear-to-br from-rose-500 to-pink-400 text-white shadow-xl shadow-rose-200/40">
          <BookOpen size={24} />
        </div>
      </div>

      <nav className="space-y-3">
        {menuItems.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => {
              setSelectedTag(null)
              setActivePage(item.key)
            }}
            className={`group flex w-full items-center justify-between rounded-4xl px-4 py-4 text-left transition-all duration-200 ${
              activePage === item.key
                ? 'bg-rose-100 text-rose-900 shadow-lg shadow-rose-200/30'
                : 'text-rose-600 hover:bg-rose-50 hover:text-rose-900'
            }`}
          >
            <span className="flex items-center gap-3 font-medium">
              <item.Icon size={18} className="text-rose-400 transition duration-200 group-hover:text-rose-700" />
              {item.label}
            </span>
            {item.key === 'tags' ? <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">{tags.length}</span> : null}
          </button>
        ))}
      </nav>

      <div className="mt-8 rounded-4xl border border-rose-200/80 bg-rose-50 p-5 shadow-inner shadow-rose-200/20">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-rose-900">Tag quick access</p>
            <p className="text-xs text-rose-500">Filter notes fast</p>
          </div>
          <Tag size={16} className="text-rose-400" />
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.slice(0, 8).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setSelectedTag(tag)
                setActivePage('tags')
              }}
              className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 transition hover:border-rose-300 hover:bg-rose-100"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

     
    </aside>
    </>
  )
}
