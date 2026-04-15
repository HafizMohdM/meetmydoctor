import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'motion/react'

export const Pagination = ({ page, totalPages, onPage }) => {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className="flex items-center justify-center gap-1.5 mt-10">
      <button
        onClick={() => onPage(page - 1)}
        disabled={page === 1}
        className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 text-slate-600
          hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronLeft size={16} />
      </button>

      {pages.map((p) => (
        <motion.button
          key={p}
          onClick={() => onPage(p)}
          whileTap={{ scale: 0.93 }}
          className={[
            'w-9 h-9 flex items-center justify-center rounded-xl text-sm font-medium transition-all',
            p === page
              ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
              : 'text-slate-600 hover:bg-slate-100 border border-slate-200',
          ].join(' ')}
        >
          {p}
        </motion.button>
      ))}

      <button
        onClick={() => onPage(page + 1)}
        disabled={page === totalPages}
        className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 text-slate-600
          hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  )
}
