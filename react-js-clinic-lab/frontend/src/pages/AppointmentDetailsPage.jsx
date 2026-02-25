import React, { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import FormField from '../components/FormField.jsx'
import Toast from '../components/Toast.jsx'
import { appointmentsApi, patientsApi } from '../services/api.js'
import { required } from '../utils/validators.js'

/**
 * LAB TEACHING POINTS:
 * - Detail fetch + edit
 * - Date/time conversions for datetime-local input
 * - Joining patient list for select
 */
function toLocalInputValue(isoString) {
  const d = new Date(isoString)
  const pad = (n) => String(n).padStart(2, '0')
  const yyyy = d.getFullYear()
  const mm = pad(d.getMonth() + 1)
  const dd = pad(d.getDate())
  const hh = pad(d.getHours())
  const min = pad(d.getMinutes())
  return `${yyyy}-${mm}-${dd}T${hh}:${min}`
}

export default function AppointmentDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [item, setItem] = useState(null)
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState('')

  const [patientId, setPatientId] = useState('')
  const [startsAtLocal, setStartsAtLocal] = useState('')
  const [reason, setReason] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        setLoading(true)
        const [p, a] = await Promise.all([patientsApi.list(), appointmentsApi.get(id)])
        if (cancelled) return
        setPatients(p.items)
        setItem(a.item)
        setPatientId(a.item.patientId)
        setStartsAtLocal(toLocalInputValue(a.item.startsAt))
        setReason(a.item.reason || '')
      } catch (err) {
        if (!cancelled) setToast(err.message || 'Failed to load appointment.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [id])

  const patientById = useMemo(() => {
    const map = new Map()
    patients.forEach(p => map.set(p.id, p))
    return map
  }, [patients])

  const errors = useMemo(() => {
    const e = {}
    if (!required(patientId)) e.patientId = 'Pick a patient.'
    if (!required(startsAtLocal)) e.startsAt = 'Pick a date/time.'
    if (!required(reason)) e.reason = 'Reason is required.'
    return e
  }, [patientId, startsAtLocal, reason])

  async function save() {
    if (Object.keys(errors).length) {
      setToast('Fix the form errors first.')
      return
    }
    try {
      const p = patientById.get(patientId)
      const payload = {
        patientId,
        patientName: p?.fullName || 'Unknown',
        startsAt: new Date(startsAtLocal).toISOString(),
        reason
      }
      const updated = await appointmentsApi.update(id, payload)
      setItem(updated.item)
      setToast('Saved.')
    } catch (err) {
      setToast(err.message || 'Failed to save.')
    }
  }

  async function deleteAppointment() {
    const ok = confirm('Delete this appointment?')
    if (!ok) return
    try {
      await appointmentsApi.remove(id)
      setToast('Deleted. Redirecting…')
      setTimeout(() => navigate('/appointments', { replace: true }), 700)
    } catch (err) {
      setToast(err.message || 'Failed to delete.')
    }
  }

  if (loading) return <div className="card">Loading appointment…</div>
  if (!item) return <div className="card">Appointment not found.</div>

  return (
    <div className="grid" style={{ gap: 14 }}>
      <Toast message={toast} onClose={() => setToast('')} />

      <div className="card">
        <div className="row">
          <div>
            <div style={{ fontWeight: 900, fontSize: 18 }}>Appointment</div>
            <div className="muted">Edit and manage a single appointment.</div>
          </div>
          <div className="row" style={{ gap: 10 }}>
            <Link className="btn" to="/appointments">Back</Link>
            <button className="btn btn-danger" onClick={deleteAppointment}>Delete</button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="grid" style={{ gap: 10 }}>
          <FormField label="Patient *" error={errors.patientId}>
            <select className="input" value={patientId} onChange={(e) => setPatientId(e.target.value)}>
              <option value="">Select patient…</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.fullName}</option>)}
            </select>
          </FormField>

          <FormField label="Start date/time *" error={errors.startsAt}>
            <input className="input" type="datetime-local" value={startsAtLocal} onChange={(e) => setStartsAtLocal(e.target.value)} />
          </FormField>

          <FormField label="Reason *" error={errors.reason}>
            <input className="input" value={reason} onChange={(e) => setReason(e.target.value)} />
          </FormField>

          <div className="row" style={{ justifyContent: 'flex-start', gap: 10 }}>
            <button className="btn btn-primary" onClick={save}>Save</button>
            <span className="muted" style={{ fontSize: 12 }}>
              Current: {new Date(item.startsAt).toLocaleString()} • Patient: {item.patientName}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
