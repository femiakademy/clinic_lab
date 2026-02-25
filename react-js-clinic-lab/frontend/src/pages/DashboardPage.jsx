import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { appointmentsApi, patientsApi } from '../services/api.js'

/**
 * LAB TEACHING POINTS:
 * - useEffect for data fetching
 * - loading and error UI
 * - derived state with useMemo
 * - linking to details pages
 */
export default function DashboardPage() {
  const [patients, setPatients] = useState([])
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        setLoading(true)
        setError('')
        const [p, a] = await Promise.all([patientsApi.list(), appointmentsApi.list()])
        if (!cancelled) {
          setPatients(p.items)
          setAppointments(a.items)
        }
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load dashboard data.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  const nextAppointments = useMemo(() => {
    const now = new Date()
    return [...appointments]
      .sort((x, y) => new Date(x.startsAt).getTime() - new Date(y.startsAt).getTime())
      .filter(a => new Date(a.startsAt) >= now)
      .slice(0, 5)
  }, [appointments])

  if (loading) return <div className="card">Loading dashboard…</div>
  if (error) return <div className="card" style={{ borderColor: '#ef4444' }}>{error}</div>

  return (
    <div className="grid grid-2">
      <div className="card">
        <div className="row">
          <div>
            <div style={{ fontWeight: 800 }}>Patients</div>
            <div className="muted">Manage patient records (CRUD).</div>
          </div>
          <Link className="btn" to="/patients">Open</Link>
        </div>
        <div style={{ marginTop: 14 }}>
          <div className="muted">Total patients</div>
          <div style={{ fontSize: 34, fontWeight: 900 }}>{patients.length}</div>
        </div>
      </div>

      <div className="card">
        <div className="row">
          <div>
            <div style={{ fontWeight: 800 }}>Appointments</div>
            <div className="muted">Schedule and track appointments.</div>
          </div>
          <Link className="btn" to="/appointments">Open</Link>
        </div>

        <div style={{ marginTop: 14 }}>
          <div className="muted" style={{ marginBottom: 10 }}>Next 5 upcoming</div>
          {nextAppointments.length === 0 ? (
            <div className="muted">No upcoming appointments.</div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>When</th>
                  <th>Patient</th>
                  <th>Reason</th>
                </tr>
              </thead>
              <tbody>
                {nextAppointments.map(a => (
                  <tr key={a.id}>
                    <td>{new Date(a.startsAt).toLocaleString()}</td>
                    <td>{a.patientName}</td>
                    <td>{a.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}
