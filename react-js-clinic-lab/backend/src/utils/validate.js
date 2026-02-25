export function requireFields(obj, fields = []) {
  const missing = []
  for (const f of fields) {
    const val = obj?.[f]
    if (val === undefined || val === null || String(val).trim() === '') missing.push(f)
  }
  return missing
}
