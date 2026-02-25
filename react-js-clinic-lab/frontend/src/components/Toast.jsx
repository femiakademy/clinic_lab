import React, { useEffect } from 'react'

/**
 * Minimal "toast" message component.
 * We keep it simple (no external libs) so students see how state drives UI.
 */
export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => onClose?.(), 3500)
    return () => clearTimeout(t)
  }, [message, onClose])

  if (!message) return null

  return (
    <div style={{
      position: 'fixed',
      right: 16,
      bottom: 16,
      background: '#0f172a',
      color: 'white',
      padding: '10px 12px',
      borderRadius: 12,
      boxShadow: '0 10px 30px rgba(0,0,0,0.18)',
      maxWidth: 420,
      zIndex: 9999
    }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div>{message}</div>
        <button className="btn" onClick={onClose} style={{ background: 'transparent', borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}>x</button>
      </div>
    </div>
  )
}
