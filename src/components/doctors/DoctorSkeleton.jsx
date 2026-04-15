import { motion } from 'motion/react'

const Shimmer = ({ className = '' }) => (
  <motion.div
    className={`bg-slate-200 rounded-lg ${className}`}
    animate={{ opacity: [0.5, 1, 0.5] }}
    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
  />
)

export const DoctorSkeleton = () => (
  <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden"
    style={{ boxShadow: '0 2px 8px rgba(15,23,42,0.06)' }}>
    <div className="h-1 bg-slate-100" />
    <div className="p-5">
      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        <Shimmer className="w-16 h-16 rounded-xl flex-shrink-0" />
        <div className="flex-1">
          <Shimmer className="h-4 w-32 mb-2" />
          <Shimmer className="h-5 w-24 rounded-full mb-2" />
          <Shimmer className="h-3 w-40" />
        </div>
        <div>
          <Shimmer className="h-3 w-16 mb-1" />
          <Shimmer className="h-5 w-12" />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4 p-3 bg-slate-50 rounded-xl">
        {[1, 2, 3].map((i) => (
          <div key={i} className="text-center">
            <Shimmer className="h-4 w-8 mx-auto mb-1" />
            <Shimmer className="h-3 w-14 mx-auto" />
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div>
          <Shimmer className="h-3 w-20 mb-1" />
          <Shimmer className="h-3 w-28" />
        </div>
        <div className="flex gap-2">
          <Shimmer className="w-8 h-8 rounded-lg" />
          <Shimmer className="w-16 h-8 rounded-lg" />
        </div>
      </div>
    </div>
  </div>
)

export const DoctorSkeletonGrid = ({ count = 9 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
    {Array.from({ length: count }).map((_, i) => (
      <DoctorSkeleton key={i} />
    ))}
  </div>
)
