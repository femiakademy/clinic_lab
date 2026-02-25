import { Router } from 'express'
import { nanoid } from 'nanoid'
import { readStore, writeStore } from '../db/store.js'
import { requireFields } from '../utils/validate.js'

const router = Router()

router.get('/', (req, res) => {
  const store = readStore()
  res.json({ items: store.patients })
})

router.get('/:id', (req, res) => {
  const store = readStore()
  const item = store.patients.find(p => p.id === req.params.id)
  if (!item) return res.status(404).json({ message: 'Patient not found.' })
  res.json({ item })
})

router.post('/', (req, res) => {
  const missing = requireFields(req.body, ['fullName'])
  if (missing.length) return res.status(400).json({ message: `Missing: ${missing.join(', ')}` })

  const store = readStore()
  const item = {
    id: `p_${nanoid(6)}`,
    fullName: String(req.body.fullName),
    dob: req.body.dob || '',
    phone: req.body.phone || '',
    email: req.body.email || ''
  }
  store.patients.unshift(item)
  writeStore(store)
  res.status(201).json({ item })
})

router.put('/:id', (req, res) => {
  const store = readStore()
  const idx = store.patients.findIndex(p => p.id === req.params.id)
  if (idx === -1) return res.status(404).json({ message: 'Patient not found.' })

  const current = store.patients[idx]
  const next = {
    ...current,
    fullName: req.body.fullName ?? current.fullName,
    dob: req.body.dob ?? current.dob,
    phone: req.body.phone ?? current.phone,
    email: req.body.email ?? current.email
  }

  if (!String(next.fullName || '').trim()) return res.status(400).json({ message: 'fullName is required.' })

  store.patients[idx] = next
  writeStore(store)
  res.json({ item: next })
})

router.delete('/:id', (req, res) => {
  const store = readStore()
  const id = req.params.id

  const exists = store.patients.some(p => p.id === id)
  if (!exists) return res.status(404).json({ message: 'Patient not found.' })

  store.patients = store.patients.filter(p => p.id !== id)
  // Cascade delete appointments for the patient to keep data consistent
  store.appointments = store.appointments.filter(a => a.patientId !== id)

  writeStore(store)
  res.json({ ok: true })
})

export default router
