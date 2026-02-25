import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FormField from '../components/FormField.jsx'
import Toast from '../components/Toast.jsx'
import { isEmail, minLength, required } from '../utils/validators.js'
import { useAuth } from '../context/AuthContext.jsx'

/**
 * LAB TEACHING POINTS:
 * - Controlled inputs
 * - Basic validation
 * - Loading state
 * - Conditional rendering
 * - Using context (AuthContext)
 * - Navigation after login
 */
export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [email, setEmail] = useState('instructor@clinic.local')
  const [password, setPassword] = useState('password123')
  const [submitting, setSubmitting] = useState(false)

  const [toast, setToast] = useState('')

  const errors = useMemo(() => {
    const e = {}
    if (!required(email)) e.email = 'Email is required.'
    else if (!isEmail(email)) e.email = 'Enter a valid email.'

    if (!required(password)) e.password = 'Password is required.'
    else if (!minLength(password, 8)) e.password = 'Password must be at least 8 characters.'
    return e
  }, [email, password])

  const isValid = Object.keys(errors).length === 0

  async function onSubmit(e) {
    e.preventDefault()
    if (!isValid) {
      setToast('Fix the form errors before submitting.')
      return
    }
    try {
      setSubmitting(true)
      await login({ email, password })
      navigate('/', { replace: true })
    } catch (err) {
      setToast(err.message || 'Login failed.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="container" style={{ paddingTop: 40 }}>
      <Toast message={toast} onClose={() => setToast('')} />
      <div className="card" style={{ maxWidth: 520, margin: '0 auto' }}>
        <div style={{ fontWeight: 800, fontSize: 18 }}>Sign in</div>
        <div className="muted" style={{ marginTop: 6 }}>
          Use the sample credentials or create your own backend users later.
        </div>

        <form onSubmit={onSubmit} style={{ marginTop: 16 }}>
          <div className="grid" style={{ gap: 12 }}>
            <FormField label="Email" error={errors.email} hint="Example: instructor@clinic.local">
              <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@domain.com" />
            </FormField>

            <FormField label="Password" error={errors.password} hint="Minimum 8 characters">
              <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" />
            </FormField>

            <button className={`btn btn-primary`} disabled={submitting} type="submit" style={{ width: '100%' }}>
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
          </div>
        </form>

        <div className="card" style={{ marginTop: 16, background: '#f8fafc' }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>Lab hint</div>
          <div className="muted">
            Press <span className="kbd">Ctrl</span> + <span className="kbd">Shift</span> + <span className="kbd">I</span> to open DevTools and watch network requests.
          </div>
        </div>
      </div>
    </div>
  )
}
