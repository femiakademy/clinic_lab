/**
 * Tiny validation helpers.
 * Students can expand these as needed.
 */

export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').toLowerCase())
}

export function required(value) {
  return String(value || '').trim().length > 0
}

export function minLength(value, n) {
  return String(value || '').trim().length >= n
}
