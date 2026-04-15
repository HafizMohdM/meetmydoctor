import { Star, Clock, MapPin, MessageCircle, ChevronRight, BadgeCheck } from 'lucide-react'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'

const RatingStars = ({ rating }) => (
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        size={12}
        className={i <= Math.floor(rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'}
      />
    ))}
    <span className="text-xs font-semibold text-slate-700 ml-1">{rating.toFixed(1)}</span>
  </div>
)

const SpecialtyBadge = ({ label }) => (
  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
    {label}
  </span>
)

const AvailabilityDot = ({ available }) => (
  <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${available ? 'text-emerald-600' : 'text-slate-400'}`}>
    <span className={`w-1.5 h-1.5 rounded-full ${available ? 'bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.2)]' : 'bg-slate-300'}`} />
    {available ? 'Available' : 'Unavailable'}
  </span>
)

export const DoctorCard = ({ doctor }) => {
  const { name, specialty, hospital, experience, rating, reviews, available, avatar, consultFee, nextSlot, education } = doctor

  return (
    <Card hoverable padding="none" className="overflow-hidden group">
      {/* Top color strip */}
      <div className="h-1 bg-gradient-to-r from-blue-500 to-sky-400" />

      <div className="p-5">
        {/* Header row */}
        <div className="flex items-start gap-4 mb-4">
          <div className="relative flex-shrink-0">
            <img
              src={avatar}
              alt={name}
              className="w-16 h-16 rounded-xl object-cover border-2 border-white"
              style={{ boxShadow: '0 2px 8px rgba(15,23,42,0.12)' }}
            />
            <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${available ? 'bg-emerald-400' : 'bg-slate-300'}`} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <h3 className="text-sm font-semibold text-slate-900 truncate">{name}</h3>
              <BadgeCheck size={14} className="text-blue-500 flex-shrink-0" />
            </div>
            <SpecialtyBadge label={specialty} />
            <div className="flex items-center gap-1 mt-2">
              <MapPin size={11} className="text-slate-400" />
              <span className="text-xs text-slate-500 truncate">{hospital}</span>
            </div>
          </div>

          <div className="text-right flex-shrink-0">
            <p className="text-xs text-slate-400 mb-0.5">Consult fee</p>
            <p className="text-base font-bold text-slate-900">${consultFee}</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 mb-4 p-3 bg-slate-50 rounded-xl">
          <div className="text-center">
            <p className="text-sm font-bold text-slate-900">{experience}y</p>
            <p className="text-xs text-slate-500">Experience</p>
          </div>
          <div className="text-center border-x border-slate-200">
            <div className="flex justify-center mb-0.5">
              <RatingStars rating={rating} />
            </div>
            <p className="text-xs text-slate-500">{reviews} reviews</p>
          </div>
          <div className="text-center">
            <p className="text-sm font-bold text-slate-900 truncate text-xs">{education.split(' ').slice(0, 2).join(' ')}</p>
            <p className="text-xs text-slate-500">Education</p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <AvailabilityDot available={available} />
            {available && (
              <div className="flex items-center gap-1">
                <Clock size={11} className="text-slate-400" />
                <span className="text-xs text-slate-500">{nextSlot}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-colors">
              <MessageCircle size={14} />
            </button>
            <Button size="sm" icon={ChevronRight} disabled={!available} className="!flex-row-reverse">
              Book
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
