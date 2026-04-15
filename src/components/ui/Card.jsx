import { motion } from 'motion/react'

export const Card = ({
  children,
  className = '',
  hoverable = false,
  onClick,
  padding = 'md',
}) => {
  const paddings = { sm: 'p-4', md: 'p-6', lg: 'p-8', none: '' }

  const base = (
    'bg-white rounded-2xl border border-slate-100 ' +
    paddings[padding] + ' ' +
    className
  )

  if (hoverable || onClick) {
    return (
      <motion.div
        onClick={onClick}
        className={base + ' cursor-pointer'}
        style={{ boxShadow: '0 2px 8px rgba(15,23,42,0.06), 0 0 0 1px rgba(15,23,42,0.04)' }}
        whileHover={{
          y: -4,
          boxShadow: '0 12px 32px rgba(37,99,235,0.12), 0 2px 8px rgba(15,23,42,0.06)',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div
      className={base}
      style={{ boxShadow: '0 2px 8px rgba(15,23,42,0.06), 0 0 0 1px rgba(15,23,42,0.04)' }}
    >
      {children}
    </div>
  )
}

export const CardHeader = ({ children, className = '' }) => (
  <div className={`flex items-center justify-between mb-4 ${className}`}>{children}</div>
)

export const CardBody = ({ children, className = '' }) => (
  <div className={className}>{children}</div>
)
