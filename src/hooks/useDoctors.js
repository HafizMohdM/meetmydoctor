import { useState, useEffect, useCallback, useRef } from 'react'
import { fetchDoctors, fetchSpecialties } from '../services/api'

const LIMIT = 9
const SEARCH_DEBOUNCE_MS = 350

const getErrorMessage = (err) => {
  if (err.name === 'AbortError') return null          // cancelled — not a user-facing error
  if (!navigator.onLine) return 'No internet connection. Please check your network.'
  if (err.status === 404) return 'Doctor service not found. Contact support.'
  if (err.status >= 500) return 'Server error. Please try again in a moment.'
  return err.message || 'Failed to load doctors. Please try again.'
}

export const useDoctors = () => {
  const [doctors, setDoctors] = useState([])
  const [specialties, setSpecialties] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [search, setSearch] = useState('')
  const [specialty, setSpecialty] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  // Debounced search — avoids firing on every keystroke
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const searchTimer = useRef(null)

  const handleSetSearch = useCallback((value) => {
    setSearch(value)
    clearTimeout(searchTimer.current)
    searchTimer.current = setTimeout(() => setDebouncedSearch(value), SEARCH_DEBOUNCE_MS)
  }, [])

  // Reset to page 1 when filters change
  useEffect(() => {
    setPage(1)
  }, [debouncedSearch, specialty])

  // Fetch doctors — aborts in-flight request on dependency change or unmount
  useEffect(() => {
    const controller = new AbortController()

    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetchDoctors(
          { page, limit: LIMIT, search: debouncedSearch, specialty },
          { signal: controller.signal }
        )
        setDoctors(res.data)
        setTotalPages(res.totalPages)
        setTotal(res.total)
      } catch (err) {
        const msg = getErrorMessage(err)
        if (msg) setError(msg)          // null = aborted, don't overwrite state
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [page, debouncedSearch, specialty, retryCount])

  // Fetch specialties once — non-critical, silent fail
  useEffect(() => {
    const controller = new AbortController()

    fetchSpecialties({ signal: controller.signal })
      .then(setSpecialties)
      .catch(() => {})

    return () => controller.abort()
  }, [])

  const retry = useCallback(() => setRetryCount((n) => n + 1), [])

  return {
    doctors,
    specialties,
    loading,
    error,
    page,
    totalPages,
    total,
    search,
    specialty,
    setPage,
    setSearch: handleSetSearch,
    setSpecialty,
    retry,
  }
}
