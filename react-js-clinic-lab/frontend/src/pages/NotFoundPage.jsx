import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="card">
      <div style={{ fontWeight: 900, fontSize: 18 }}>Page not found</div>
      <div className="muted" style={{ marginTop: 6 }}>
        The page you tried to open does not exist.
      </div>
      <div style={{ marginTop: 12 }}>
        <Link className="btn" to="/">Go home</Link>
      </div>
    </div>
  )
}
