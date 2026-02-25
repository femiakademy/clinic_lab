import fs from 'fs'
import path from 'path'

const DATA_PATH = path.resolve(process.cwd(), 'src/db/data.json')

function ensureFile() {
  if (!fs.existsSync(DATA_PATH)) {
    const initial = {
      users: [
        // default user for lab
        { id: 'u_instructor', email: 'instructor@clinic.local', password: 'password123', role: 'instructor' }
      ],
      patients: [
        { id: 'p_001', fullName: 'Amina Yusuf', dob: '1990-04-12', phone: '555-0101', email: 'amina@example.com' },
        { id: 'p_002', fullName: 'Daniel Brooks', dob: '1984-11-03', phone: '555-0102', email: 'daniel@example.com' }
      ],
      appointments: [
        { id: 'a_001', patientId: 'p_001', patientName: 'Amina Yusuf', startsAt: new Date(Date.now() + 86400000).toISOString(), reason: 'Consultation' }
      ]
    }
    fs.mkdirSync(path.dirname(DATA_PATH), { recursive: true })
    fs.writeFileSync(DATA_PATH, JSON.stringify(initial, null, 2), 'utf-8')
  }
}

export function readStore() {
  ensureFile()
  const raw = fs.readFileSync(DATA_PATH, 'utf-8')
  return JSON.parse(raw)
}

export function writeStore(store) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(store, null, 2), 'utf-8')
}
