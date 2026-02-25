import express from 'express'
import cors from 'cors'
import morgan from 'morgan'

import authRoutes from './routes/auth.js'
import patientsRoutes from './routes/patients.js'
import appointmentsRoutes from './routes/appointments.js'

const app = express()

// In production you'd restrict this; for the lab we keep it easy.
app.use(cors({ origin: true, credentials: true }))
app.use(express.json())
app.use(morgan('dev'))

// Simple health check
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'clinic-lab-backend' })
})

app.use('/api/auth', authRoutes)
app.use('/api/patients', patientsRoutes)
app.use('/api/appointments', appointmentsRoutes)

// Fallback
app.use((req, res) => {
  res.status(404).json({ message: 'Not found' })
})

const port = process.env.PORT || 5050
app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`)
})
