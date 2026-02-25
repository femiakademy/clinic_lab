import React from 'react'

/**
 * Reusable form field wrapper:
 * - Encourages consistent UI
 * - Teaches component reuse
 *
 * Usage:
 * <FormField label="Email">
 *   <input className="input" />
 * </FormField>
 */
export default function FormField({ label, hint, error, children }) {
  return (
    <div style={{ width: '100%' }}>
      {label ? <label className="label">{label}</label> : null}
      {children}
      {hint && !error ? <div className="muted" style={{ fontSize: 12, marginTop: 6 }}>{hint}</div> : null}
      {error ? <div style={{ color: '#ef4444', fontSize: 12, marginTop: 6 }}>{error}</div> : null}
    </div>
  )
}
