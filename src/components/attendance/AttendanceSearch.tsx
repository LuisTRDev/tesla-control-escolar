import type { KeyboardEvent, RefObject } from 'react'
import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import type { Classroom } from '@/types'

type Props = {
  searchRef: RefObject<HTMLInputElement>
  classroom: Classroom
  query: string
  hint: string
  onQueryChange: (value: string) => void
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void
}

export default function AttendanceSearch({ searchRef, classroom, query, hint, onQueryChange, onKeyDown }: Props) {
  return (
    <div className="relative min-w-0" data-tour="search">
      <Search className="absolute left-4 top-3.5 text-slate-500 dark:text-slate-400" size={20} />
      <Input
        ref={searchRef}
        className="pl-12"
        placeholder={`Buscar en ${classroom.grade} ${classroom.section}: apellido, nombre o DNI`}
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        onKeyDown={onKeyDown}
        enterKeyHint="search"
        aria-describedby={hint ? 'search-hint' : undefined}
      />
      {query && <button type="button" onClick={() => onQueryChange('')} className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800" aria-label="Limpiar búsqueda"><X size={18} /></button>}
      {hint && <p id="search-hint" role="status" className="mt-1 text-xs font-semibold text-amber-700 dark:text-amber-400">{hint}</p>}
    </div>
  )
}
