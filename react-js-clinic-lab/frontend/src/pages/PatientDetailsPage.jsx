import React, { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import FormField from '../components/FormField.jsx'
import Toast from '../components/Toast.jsx'
import { appointmentsApi, patientsApi } from '../services/api.js'
import { required } from '../utils/validators.js'

/**
 * LAB TEACHING POINTS:
 * - useParams + detail fetch
 * - Edit form pre-filled with API data
 * - Related data (appointments for patient)
 * - Coordinating multiple async calls
 */
export default function PatientDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [patient, setPatient] = useState(null)
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState('')

  // Edit form
  const [fullName, setFullName] = useState('')
  const [dob, setDob] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        setLoading(true)
        const [p, a] = await Promise.all([patientsApi.get(id), appointmentsApi.list()])
        if (cancelled) return
        setPatient(p.item)
        setAppointments(a.items.filter(x => x.patientId === id))
        setFullName(p.item.fullName || '')
        setDob(p.item.dob || '')
        setPhone(p.item.phone || '')
        setEmail(p.item.email || '')
      } catch (err) {
        if (!cancelled) setToast(err.message || 'Failed to load patient.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [id])

  const errors = useMemo(() => {
    const e = {}
    if (!required(fullName)) e.fullName = 'Full name is required.'
    return e
  }, [fullName])

  async function save() {
    if (Object.keys(errors).length) {
      setToast('Fix the form errors first.')
      return
    }
    try {
      const payload = { fullName, dob, phone, email }
      const updated = await patientsApi.update(id, payload)
      setPatient(updated.item)
      setToast('Saved.')
    } catch (err) {
      setToast(err.message || 'Failed to save.')
    }
  }

  async function deletePatient() {
    const ok = confirm('Delete this patient? This will also delete related appointments.')
    if (!ok) return
    try {
      await patientsApi.remove(id)
      setToast('Deleted. Redirecting…')
      setTimeout(() => navigate('/patients', { replace: true }), 800)
    } catch (err) {
      setToast(err.message || 'Failed to delete.')
    }
  }

  if (loading) return <div className="card">Loading patient…</div>
  if (!patient) return <div className="card">Patient not found.</div>

  return (
    <div className="grid" style={{ gap: 14 }}>
      <Toast message={toast} onClose={() => setToast('')} />

      <div className="card">
        <div className="row">
          <div>
            <div style={{ fontWeight: 900, fontSize: 18 }}>{patient.fullName}</div>
            <div className="muted">Patient details and related appointments.</div>
          </div>
          <div className="row" style={{ gap: 10 }}>
            <Link className="btn" to="/patients">Back</Link>
            <button className="btn btn-danger" onClick={deletePatient}>Delete</button>
          </div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <div style={{ fontWeight: 800 }}>Edit patient</div>
          <div className="grid" style={{ gap: 10, marginTop: 12 }}>
            <FormField label="Full name *" error={errors.fullName}>
              <input className="input" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </FormField>
            <FormField label="Date of birth">
              <input className="input" type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
            </FormField>
            <FormField label="Phone">
              <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </FormField>
            <FormField label="Email">
              <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
            </FormField>
            <div className="row" style={{ justifyContent: 'flex-start', gap: 10 }}>
              <button className="btn btn-primary" onClick={save}>Save</button>
              <span className="muted" style={{ fontSize: 12 }}>Tip: teach students how to disable Save when nothing changed.</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="row">
            <div style={{ fontWeight: 800 }}>Appointments</div>
            <span className="badge">{appointments.length}</span>
          </div>
          <div style={{ marginTop: 10 }}>
            {appointments.length === 0 ? (
              <div className="muted">No appointments for this patient.</div>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>When</th>
                    <th>Reason</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map(a => (
                    <tr key={a.id}>
                      <td>{new Date(a.startsAt).toLocaleString()}</td>
                      <td>{a.reason}</td>
                      <td><Link className="btn" to={`/appointments/${a.id}`}>Open</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
