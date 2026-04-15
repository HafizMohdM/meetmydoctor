const BASE_URL = 'http://localhost:8003'
const TIMEOUT_MS = 10000

// -- Core fetch wrapper: timeout + abort + HTTP error surfacing --
const request = async (path, { signal } = {}) => {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  // Merge caller's signal with our timeout signal
  const mergedSignal = signal
    ? AbortSignal.any([signal, controller.signal])
    : controller.signal

  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      signal: mergedSignal,
      headers: { Accept: 'application/json' },
    })

    if (!res.ok) {
      const body = await res.json().catch(() => ({}))
      const msg = body?.detail || body?.message || `HTTP ${res.status}`
      const err = new Error(msg)
      err.status = res.status
      throw err
    }

    return res.json()
  } finally {
    clearTimeout(timer)
  }
}

// -- Response normalizers: decouple API shape from UI contract --

/**
 * Normalizes the /doctors response to:
 * { data: Doctor[], total: number, page: number, totalPages: number, limit: number }
 *
 * Adjust the field mappings below to match your FastAPI response shape.
 */
const normalizeDoctorsResponse = (raw, { page, limit }) => {
  // FastAPI paginated response (common pattern):
  // { items: [], total: number }  OR  { data: [], total: number, pages: number }
  const items = raw.items ?? raw.data ?? raw.results ?? raw ?? []
  const total = raw.total ?? raw.count ?? items.length
  const totalPages = raw.pages ?? raw.total_pages ?? Math.ceil(total / limit)

  return {
    data: items,
    total,
    page,
    totalPages,
    limit,
  }
}

/**
 * Normalizes the /specialties response to: string[]
 *
 * Adjust if your API returns objects like [{ id, name }].
 */
const normalizeSpecialties = (raw) => {
  if (!Array.isArray(raw)) return []
  // If items are objects, extract the name field
  return raw
    .map((s) => (typeof s === 'string' ? s : s.name ?? s.label ?? String(s)))
    .filter(Boolean)
    .sort()
}

// -- Public API --

export const fetchDoctors = async (
  { page = 1, limit = 9, search = '', specialty = '' } = {},
  { signal } = {}
) => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    ...(search && { search }),
    ...(specialty && { specialty }),
  })

  const raw = await request(`/doctors?${params}`, { signal })
  return normalizeDoctorsResponse(raw, { page, limit })
}

export const fetchSpecialties = async ({ signal } = {}) => {
  const raw = await request('/specialties', { signal })
  return normalizeSpecialties(raw)
}
