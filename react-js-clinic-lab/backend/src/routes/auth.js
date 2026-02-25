import { Router } from 'express'
import { readStore } from '../db/store.js'
import { requireFields } from '../utils/validate.js'

const router = Router()

/**
 * LAB NOTE:
 * This is intentionally NOT a production auth system.
 * No hashing, no tokens, no sessions.
 *
 * Purpose: teach client-side flows (login form, protected routes) without spending the course on auth.
 */

router.post('/login', (req, res) => {
  const missing = requireFields(req.body, ['email', 'password'])
  if (missing.length) return res.status(400).json({ message: `Missing: ${missing.join(', ')}` })

  const { email, password } = req.body
  const store = readStore()
  const user = store.users.find(u => u.email.toLowerCase() === String(email).toLowerCase() && u.password === password)

  if (!user) return res.status(401).json({ message: 'Invalid email or password.' })

  // Return a safe user object
  res.json({ user: { id: user.id, email: user.email, role: user.role } })
})

router.post('/logout', (req, res) => {
  // No real session state exists in this lab. We just respond OK.
  res.json({ ok: true })
})

export default router
