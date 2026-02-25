import React from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div>
      <header className="card" style={{ borderRadius: 0, borderLeft: 0, borderRight: 0 }}>
        <div className="container">
          <div className="row">
            <div className="row" style={{ gap: 10 }}>
              <div style={{ fontWeight: 800 }}>Clinic Appointment Manager</div>
              <span className="badge">React JavaScript Lab</span>
            </div>

            <nav className="row" style={{ gap: 14 }}>
              <NavLink to="/" end className={({ isActive }) => isActive ? 'badge' : 'muted'}>Dashboard</NavLink>
              <NavLink to="/patients" className={({ isActive }) => isActive ? 'badge' : 'muted'}>Patients</NavLink>
              <NavLink to="/appointments" className={({ isActive }) => isActive ? 'badge' : 'muted'}>Appointments</NavLink>
            </nav>

            <div className="row" style={{ gap: 10 }}>
              <span className="muted">Signed in as <strong>{user?.email}</strong></span>
              <button className="btn" onClick={handleLogout}>Logout</button>
            </div>
          </div>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 18 }}>
        <Outlet />
      </main>
    </div>
  )
}
