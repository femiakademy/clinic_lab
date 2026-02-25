import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import FormField from '../components/FormField.jsx'
import Toast from '../components/Toast.jsx'
import { appointmentsApi, patientsApi } from '../services/api.js'
import { required } from '../utils/validators.js'

/**
 * LAB TEACHING POINTS:
 * - Joining data in the UI (appointments + patient names)
 * - Controlled form with select
 * - Sorting, filtering
 * - Create + delete
 */
export default function AppointmentsPage() {
  const [patients, setPatients] = useState([])
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState('')

  const [q, setQ] = useState('')

  // Create form
  const [patientId, setPatientId] = useState('')
  const [startsAt, setStartsAt] = useState('')
  const [reason, setReason] = useState('Consultation')

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        setLoading(true)
        const [p, a] = await Promise.all([patientsApi.list(), appointmentsApi.list()])
        if (cancelled) return
        setPatients(p.items)
        setItems(a.items)
      } catch (err) {
        if (!cancelled) setToast(err.message || 'Failed to load appointments.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  const patientById = useMemo(() => {
    const map = new Map()
    patients.forEach(p => map.set(p.id, p))
    return map
  }, [patients])

  const rows = useMemo(() => {
    const joined = items.map(a => {
      const p = patientById.get(a.patientId)
      return {
        ...a,
        patientName: p?.fullName || a.patientName || 'Unknown'
      }
    })
    const term = q.trim().toLowerCase()
    const filtered = term ? joined.filter(x =>
      x.patientName.toLowerCase().includes(term) ||
      (x.reason || '').toLowerCase().includes(term)
    ) : joined

    return filtered.sort((x, y) => new Date(y.startsAt).getTime() - new Date(x.startsAt).getTime())
  }, [items, patientById, q])

  const errors = useMemo(() => {
    const e = {}
    if (!required(patientId)) e.patientId = 'Pick a patient.'
    if (!required(startsAt)) e.startsAt = 'Pick a date/time.'
    if (!required(reason)) e.reason = 'Reason is required.'
    return e
  }, [patientId, startsAt, reason])

  async function createAppointment(e) {
    e.preventDefault()
    if (Object.keys(errors).length) {
      setToast('Fix the form errors first.')
      return
    }
    try {
      const p = patientById.get(patientId)
      const payload = {
        patientId,
        patientName: p?.fullName || 'Unknown',
        startsAt: new Date(startsAt).toISOString(),
        reason
      }
      const data = await appointmentsApi.create(payload)
      setItems(prev => [data.item, ...prev])
      setPatientId('')
      setStartsAt('')
      setReason('Consultation')
      setToast('Appointment created.')
    } catch (err) {
      setToast(err.message || 'Failed to create appointment.')
    }
  }

  async function deleteAppointment(id) {
    const ok = confirm('Delete this appointment?')
    if (!ok) return
    try {
      await appointmentsApi.remove(id)
      setItems(prev => prev.filter(x => x.id !== id))
      setToast('Deleted.')
    } catch (err) {
      setToast(err.message || 'Failed to delete appointment.')
    }
  }

  return (
    <div className="grid" style={{ gap: 14 }}>
      <Toast message={toast} onClose={() => setToast('')} />

      <div className="card">
        <div className="row">
          <div>
            <div style={{ fontWeight: 900, fontSize: 18 }}>Appointments</div>
            <div className="muted">Schedule, list, and manage appointments.</div>
          </div>
          <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search patient or reason…" style={{ width: 320 }} />
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <div style={{ fontWeight: 800 }}>Schedule appointment</div>
          <form onSubmit={createAppointment} style={{ marginTop: 12 }}>
            <div className="grid" style={{ gap: 10 }}>
              <FormField label="Patient *" error={errors.patientId}>
                <select className="input" value={patientId} onChange={(e) => setPatientId(e.target.value)}>
                  <option value="">Select patient…</option>
                  {patients.map(p => <option key={p.id} value={p.id}>{p.fullName}</option>)}
                </select>
              </FormField>

              <FormField label="Start date/time *" error={errors.startsAt} hint="Local time; backend stores ISO string">
                <input className="input" type="datetime-local" value={startsAt} onChange={(e) => setStartsAt(e.target.value)} />
              </FormField>

              <FormField label="Reason *" error={errors.reason}>
                <input className="input" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Consultation" />
              </FormField>

              <button className="btn btn-primary" type="submit">Create</button>
              <div className="muted" style={{ fontSize: 12 }}>
                Teaching note: Ask students to prevent overlaps (same patient, same time) as a stretch goal.
              </div>
            </div>
          </form>
        </div>

        <div className="card">
          <div className="row">
            <div style={{ fontWeight: 800 }}>Appointment list</div>
            <span className="badge">{rows.length} shown</span>
          </div>

          {loading ? <div style={{ marginTop: 12 }}>Loading…</div> : null}

          {!loading ? (
            <div style={{ marginTop: 12, overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>When</th>
                    <th>Patient</th>
                    <th>Reason</th>
                    <th style={{ width: 260 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(a => (
                    <tr key={a.id}>
                      <td>{new Date(a.startsAt).toLocaleString()}</td>
                      <td>{a.patientName}</td>
                      <td>{a.reason}</td>
                      <td>
                        <div className="row" style={{ justifyContent: 'flex-start', gap: 10 }}>
                          <Link className="btn" to={`/appointments/${a.id}`}>Details</Link>
                          <button className="btn btn-danger" onClick={() => deleteAppointment(a.id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {rows.length === 0 ? <div className="muted" style={{ marginTop: 12 }}>No appointments.</div> : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
