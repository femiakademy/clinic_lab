import { Router } from 'express'
import { nanoid } from 'nanoid'
import { readStore, writeStore } from '../db/store.js'
import { requireFields } from '../utils/validate.js'

const router = Router()

router.get('/', (req, res) => {
  const store = readStore()
  res.json({ items: store.appointments })
})

router.get('/:id', (req, res) => {
  const store = readStore()
  const item = store.appointments.find(a => a.id === req.params.id)
  if (!item) return res.status(404).json({ message: 'Appointment not found.' })
  res.json({ item })
})

router.post('/', (req, res) => {
  const missing = requireFields(req.body, ['patientId', 'patientName', 'startsAt', 'reason'])
  if (missing.length) return res.status(400).json({ message: `Missing: ${missing.join(', ')}` })

  const store = readStore()

  // Basic integrity check
  const patientExists = store.patients.some(p => p.id === req.body.patientId)
  if (!patientExists) return res.status(400).json({ message: 'patientId does not exist.' })

  const item = {
    id: `a_${nanoid(6)}`,
    patientId: String(req.body.patientId),
    patientName: String(req.body.patientName),
    startsAt: String(req.body.startsAt),
    reason: String(req.body.reason)
  }

  store.appointments.unshift(item)
  writeStore(store)
  res.status(201).json({ item })
})

router.put('/:id', (req, res) => {
  const store = readStore()
  const idx = store.appointments.findIndex(a => a.id === req.params.id)
  if (idx === -1) return res.status(404).json({ message: 'Appointment not found.' })

  const current = store.appointments[idx]
  const next = {
    ...current,
    patientId: req.body.patientId ?? current.patientId,
    patientName: req.body.patientName ?? current.patientName,
    startsAt: req.body.startsAt ?? current.startsAt,
    reason: req.body.reason ?? current.reason
  }

  const missing = requireFields(next, ['patientId', 'patientName', 'startsAt', 'reason'])
  if (missing.length) return res.status(400).json({ message: `Missing: ${missing.join(', ')}` })

  const patientExists = store.patients.some(p => p.id === next.patientId)
  if (!patientExists) return res.status(400).json({ message: 'patientId does not exist.' })

  store.appointments[idx] = next
  writeStore(store)
  res.json({ item: next })
})

router.delete('/:id', (req, res) => {
  const store = readStore()
  const id = req.params.id

  const exists = store.appointments.some(a => a.id === id)
  if (!exists) return res.status(404).json({ message: 'Appointment not found.' })

  store.appointments = store.appointments.filter(a => a.id !== id)
  writeStore(store)
  res.json({ ok: true })
})

export default router
