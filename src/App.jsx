import { AnimatePresence } from 'motion/react'
import { DoctorsPage } from './pages/DoctorsPage'
import './index.css'

export default function App() {
  return (
    <AnimatePresence mode="wait">
      <DoctorsPage />
    </AnimatePresence>
  )
}
