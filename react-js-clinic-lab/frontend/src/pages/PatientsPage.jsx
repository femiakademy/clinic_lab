import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import FormField from '../components/FormField.jsx'
import Toast from '../components/Toast.jsx'
import { patientsApi } from '../services/api.js'
import { required } from '../utils/validators.js'

/**
 * LAB TEACHING POINTS:
 * - CRUD list page
 * - Search filter (derived UI state)
 * - Controlled form for "Create"
 * - Optimistic UI patterns (simple)
 */
export default function PatientsPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')

  const [q, setQ] = useState('')

  // Create form state
  const [fullName, setFullName] = useState('')
  const [dob, setDob] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        setLoading(true)
        setError('')
        const data = await patientsApi.list()
        if (!cancelled) setItems(data.items)
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load patients.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return items
    return items.filter(p =>
      p.fullName.toLowerCase().includes(term) ||
      (p.email || '').toLowerCase().includes(term) ||
      (p.phone || '').toLowerCase().includes(term)
    )
  }, [items, q])

  async function createPatient(e) {
    e.preventDefault()
    if (!required(fullName)) {
      setToast('Full name is required.')
      return
    }
    try {
      const payload = { fullName, dob, phone, email }
      const data = await patientsApi.create(payload)
      setItems(prev => [data.item, ...prev])
      setFullName('')
      setDob('')
      setPhone('')
      setEmail('')
      setToast('Patient created.')
    } catch (err) {
      setToast(err.message || 'Failed to create patient.')
    }
  }

  async function deletePatient(id) {
    const ok = confirm('Delete this patient? This will also delete related appointments.')
    if (!ok) return
    try {
      await patientsApi.remove(id)
      setItems(prev => prev.filter(x => x.id !== id))
      setToast('Patient deleted.')
    } catch (err) {
      setToast(err.message || 'Failed to delete patient.')
    }
  }

  return (
    <div className="grid" style={{ gap: 14 }}>
      <Toast message={toast} onClose={() => setToast('')} />

      <div className="card">
        <div className="row">
          <div>
            <div style={{ fontWeight: 900, fontSize: 18 }}>Patients</div>
            <div className="muted">Create, search, and manage patient records.</div>
          </div>
          <div className="row" style={{ gap: 10 }}>
            <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, phone, or email…" style={{ width: 320 }} />
          </div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <div style={{ fontWeight: 800 }}>Create patient</div>
          <form onSubmit={createPatient} style={{ marginTop: 12 }}>
            <div className="grid" style={{ gap: 10 }}>
              <FormField label="Full name *">
                <input className="input" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Jane Doe" />
              </FormField>
              <FormField label="Date of birth">
                <input className="input" type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
              </FormField>
              <FormField label="Phone">
                <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="555-0101" />
              </FormField>
              <FormField label="Email">
                <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@domain.com" />
              </FormField>
              <button className="btn btn-primary" type="submit">Create</button>
              <div className="muted" style={{ fontSize: 12 }}>
                Teaching note: This form is intentionally simple. Students can add validation and form reset patterns.
              </div>
            </div>
          </form>
        </div>

        <div className="card">
          <div className="row">
            <div style={{ fontWeight: 800 }}>Patient list</div>
            <span className="badge">{filtered.length} shown</span>
          </div>

          {loading ? <div style={{ marginTop: 12 }}>Loading…</div> : null}
          {error ? <div style={{ marginTop: 12, color: '#ef4444' }}>{error}</div> : null}

          {!loading && !error ? (
            <div style={{ marginTop: 12, overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Contact</th>
                    <th style={{ width: 230 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(p => (
                    <tr key={p.id}>
                      <td>
                        <div style={{ fontWeight: 700 }}>{p.fullName}</div>
                        <div className="muted" style={{ fontSize: 12 }}>DOB: {p.dob || '—'}</div>
                      </td>
                      <td>
                        <div>{p.phone || '—'}</div>
                        <div className="muted" style={{ fontSize: 12 }}>{p.email || '—'}</div>
                      </td>
                      <td>
                        <div className="row" style={{ justifyContent: 'flex-start', gap: 10 }}>
                          <Link className="btn" to={`/patients/${p.id}`}>Details</Link>
                          <button className="btn btn-danger" onClick={() => deletePatient(p.id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filtered.length === 0 ? <div className="muted" style={{ marginTop: 12 }}>No patients found.</div> : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
