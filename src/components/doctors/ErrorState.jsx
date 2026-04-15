import { motion } from 'motion/react'
import { AlertCircle, RefreshCw } from 'lucide-react'
import { Button } from '../ui/Button'

export const ErrorState = ({ message, onRetry }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.3 }}
    className="flex flex-col items-center justify-center py-24 text-center"
  >
    <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center mb-5">
      <AlertCircle size={28} className="text-red-400" />
    </div>
    <h3 className="text-lg font-semibold text-slate-800 mb-2">Something went wrong</h3>
    <p className="text-sm text-slate-500 max-w-xs leading-relaxed mb-6">
      {message || 'Unable to load doctors. Please check your connection and try again.'}
    </p>
    <Button variant="primary" icon={RefreshCw} onClick={onRetry}>
      Try again
    </Button>
  </motion.div>
)
