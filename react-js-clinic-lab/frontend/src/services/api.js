/**
 * Minimal API layer for the lab.
 *
 * Why this exists:
 * - Students learn separation of concerns (UI vs network calls).
 * - Easy to swap mock/localStorage with a real API later.
 *
 * Rules of thumb:
 * - UI components should not assemble URLs everywhere.
 * - Keep all fetch logic here.
 */

const BASE = '/api'

async function http(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  })

  // Try to parse JSON even on errors, to show nice messages.
  const isJson = res.headers.get('content-type')?.includes('application/json')
  const data = isJson ? await res.json() : null

  if (!res.ok) {
    const message = data?.message || `Request failed: ${res.status}`
    const err = new Error(message)
    err.status = res.status
    err.data = data
    throw err
  }

  return data
}

export const authApi = {
  login: ({ email, password }) => http('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  logout: () => http('/auth/logout', { method: 'POST' }),
}

export const patientsApi = {
  list: () => http('/patients'),
  get: (id) => http(`/patients/${id}`),
  create: (payload) => http('/patients', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) => http(`/patients/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) => http(`/patients/${id}`, { method: 'DELETE' }),
}

export const appointmentsApi = {
  list: () => http('/appointments'),
  get: (id) => http(`/appointments/${id}`),
  create: (payload) => http('/appointments', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) => http(`/appointments/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) => http(`/appointments/${id}`, { method: 'DELETE' }),
}
