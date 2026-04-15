import { motion, AnimatePresence } from 'motion/react'
import { Stethoscope } from 'lucide-react'
import { useDoctors } from '../hooks/useDoctors'
import { DoctorCard } from '../components/doctors/DoctorCard'
import { DoctorSkeletonGrid } from '../components/doctors/DoctorSkeleton'
import { EmptyState } from '../components/doctors/EmptyState'
import { ErrorState } from '../components/doctors/ErrorState'
import { FilterBar } from '../components/doctors/FilterBar'
import { Pagination } from '../components/doctors/Pagination'

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
}

const gridVariants = {
  animate: { transition: { staggerChildren: 0.06 } },
}

const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
}

export const DoctorsPage = () => {
  const {
    doctors, specialties, loading, error,
    page, totalPages, total,
    search, specialty,
    setPage, setSearch, setSpecialty,
    retry,
  } = useDoctors()

  const handleReset = () => {
    setSearch('')
    setSpecialty('')
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen bg-slate-50"
    >
      {/* Header */}
      <div className="bg-white border-b border-slate-100 sticky top-0 z-10"
        style={{ boxShadow: '0 1px 3px rgba(15,23,42,0.06)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
            <Stethoscope size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 leading-tight">MediFind</h1>
            <p className="text-xs text-slate-500">Find & book top doctors</p>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-500 to-sky-400 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <p className="text-blue-100 text-sm font-medium mb-2 tracking-wide uppercase">Healthcare made simple</p>
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-3">
              Find the right doctor,<br />book instantly
            </h2>
            <p className="text-blue-100 text-base max-w-md">
              Browse verified specialists, check availability, and schedule consultations in seconds.
            </p>

            <div className="flex items-center gap-6 mt-8">
              {[
                { value: '500+', label: 'Doctors' },
                { value: '50+', label: 'Specialties' },
                { value: '4.8★', label: 'Avg Rating' },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="text-2xl font-bold">{value}</p>
                  <p className="text-blue-200 text-sm">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <FilterBar
          search={search}
          specialty={specialty}
          specialties={specialties}
          onSearch={setSearch}
          onSpecialty={setSpecialty}
          total={total}
          loading={loading}
        />

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div key="skeleton" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <DoctorSkeletonGrid count={9} />
            </motion.div>
          ) : error ? (
            <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ErrorState message={error} onRetry={retry} />
            </motion.div>
          ) : doctors.length === 0 ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <EmptyState search={search} specialty={specialty} onReset={handleReset} />
            </motion.div>
          ) : (
            <motion.div
              key={`page-${page}-${search}-${specialty}`}
              variants={gridVariants}
              initial="initial"
              animate="animate"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {doctors.map((doctor) => (
                <motion.div key={doctor.id} variants={cardVariants}>
                  <DoctorCard doctor={doctor} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {!loading && !error && doctors.length > 0 && (
          <Pagination page={page} totalPages={totalPages} onPage={setPage} />
        )}
      </div>
    </motion.div>
  )
}
