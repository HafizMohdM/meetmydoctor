import { motion } from 'motion/react'
import { SearchX } from 'lucide-react'
import { Button } from '../ui/Button'

export const EmptyState = ({ search, specialty, onReset }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="flex flex-col items-center justify-center py-24 text-center"
  >
    <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-5">
      <SearchX size={28} className="text-blue-400" />
    </div>
    <h3 className="text-lg font-semibold text-slate-800 mb-2">No doctors found</h3>
    <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
      {search
        ? `No results for "${search}"${specialty ? ` in ${specialty}` : ''}.`
        : specialty
        ? `No doctors available in ${specialty} right now.`
        : 'No doctors are available at the moment.'}
      <br />Try adjusting your filters.
    </p>
    <Button variant="outline" size="md" onClick={onReset} className="mt-6">
      Clear filters
    </Button>
  </motion.div>
)
