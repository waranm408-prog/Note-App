import { Search } from 'lucide-react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="flex w-full items-center gap-3 rounded-3xl border border-rose-200 bg-white/95 px-4 py-3 text-rose-900 shadow-sm transition focus-within:border-rose-300 dark:border-rose-300/50 dark:bg-rose-50 dark:text-rose-900">
      <Search size={18} className="text-rose-400" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search notes by title, body, or tag"
        className="w-full bg-transparent text-sm outline-none placeholder:text-rose-400 dark:placeholder:text-rose-500"
      />
    </label>
  )
}
