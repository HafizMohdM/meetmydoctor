import { Search, SlidersHorizontal, X } from 'lucide-react'

export const FilterBar = ({ search, specialty, specialties, onSearch, onSpecialty, total, loading }) => {
  const hasFilter = search || specialty

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
      {/* Search */}
      <div className="relative flex-1">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search by name, specialty, hospital..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl
            focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400
            placeholder:text-slate-400 text-slate-800 transition-all"
        />
        {search && (
          <button
            onClick={() => onSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Specialty filter */}
      <div className="relative">
        <SlidersHorizontal size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <select
          value={specialty}
          onChange={(e) => onSpecialty(e.target.value)}
          className="pl-9 pr-8 py-2.5 text-sm bg-white border border-slate-200 rounded-xl
            focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400
            text-slate-700 appearance-none cursor-pointer transition-all min-w-[180px]"
        >
          <option value="">All Specialties</option>
          {specialties.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Count + clear */}
      <div className="flex items-center gap-2 text-sm text-slate-500 flex-shrink-0">
        {!loading && (
          <span>{total} doctor{total !== 1 ? 's' : ''}</span>
        )}
        {hasFilter && (
          <button
            onClick={() => { onSearch(''); onSpecialty('') }}
            className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium"
          >
            <X size={12} /> Clear
          </button>
        )}
      </div>
    </div>
  )
}
