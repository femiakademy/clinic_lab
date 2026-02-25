# Clinic Appointment Manager (React JavaScript Lab)

This repository is a **teaching lab** designed to help students learn **React with JavaScript extensively** (no TypeScript).

It includes:
- **Frontend**: React + Vite (JavaScript), React Router, plain CSS
- **Backend**: Node.js + Express (JavaScript), simple JSON file datastore
- A realistic domain: **patients and appointments** (CRUD + searching + forms + routing)

The goal is not to be "production-perfect" — the goal is to teach core React skills in a project that feels real.

============================================================

## 1) What students will learn (mapped to React skills)

### React fundamentals
- Functional components
- JSX
- Props vs state
- Lists and keys
- Conditional rendering
- Event handling
- Controlled inputs (forms)

### Hooks
- `useState` for UI state and form state
- `useEffect` for data fetching and lifecycle patterns
- `useMemo` for derived state (search/filter/sort)

### Routing
- `react-router-dom`
- Layout routes (navbar + outlet)
- Protected routes (simple auth with Context)
- Detail routes: `/patients/:id`, `/appointments/:id`

### Client-server integration
- `fetch()` with async/await
- Loading states and error handling
- API layer abstraction (`src/services/api.js`)

### Component reuse
- Reusable `<FormField />`
- Reusable `<Toast />` for messages

============================================================

## 2) Project structure

```text
react-js-clinic-lab/
  frontend/
    public/
    src/
      components/
      context/
      layouts/
      pages/
      services/
      utils/
      App.jsx
      main.jsx
      styles.css
    vite.config.js
    package.json
    index.html

  backend/
    src/
      db/
        data.json
        store.js
      routes/
        auth.js
        patients.js
        appointments.js
      utils/
        validate.js
      server.js
    package.json

  docs/
    LAB_GUIDE.md
    RUBRIC.md

  README.md
```

============================================================

## 3) How to run the project (local)

### Prerequisites
- Node.js 18+ recommended
- npm

### Step A: Start the backend (API)
```bash
cd backend
npm install
npm run dev
```

Backend runs on:
- http://localhost:5050

Health endpoint:
- http://localhost:5050/api/health

### Step B: Start the frontend (React)
Open a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:
- http://localhost:5173

During development, the frontend proxies `/api/*` requests to `http://localhost:5050`
(this is configured in `frontend/vite.config.js`).

============================================================

## 4) Default login (for the lab)

The backend includes a default user in `backend/src/db/data.json`:

- Email: `instructor@clinic.local`
- Password: `password123`

> This is intentionally a simplified auth flow for teaching UI patterns.
> It is **NOT** production authentication.

============================================================

## 5) API overview

Base URL (when running locally):
- `http://localhost:5050/api`

### Auth
- `POST /auth/login`
- `POST /auth/logout`

Example login body:
```json
{ "email": "instructor@clinic.local", "password": "password123" }
```

### Patients (CRUD)
- `GET /patients`
- `GET /patients/:id`
- `POST /patients`
- `PUT /patients/:id`
- `DELETE /patients/:id`

Create patient body:
```json
{
  "fullName": "Jane Doe",
  "dob": "1995-07-20",
  "phone": "555-0103",
  "email": "jane@example.com"
}
```

### Appointments (CRUD)
- `GET /appointments`
- `GET /appointments/:id`
- `POST /appointments`
- `PUT /appointments/:id`
- `DELETE /appointments/:id`

Create appointment body:
```json
{
  "patientId": "p_001",
  "patientName": "Amina Yusuf",
  "startsAt": "2026-02-25T18:30:00.000Z",
  "reason": "Consultation"
}
```

============================================================

## 6) Teaching notes (recommended pacing)

See:
- `docs/LAB_GUIDE.md` for step-by-step labs
- `docs/RUBRIC.md` for grading

Suggested pacing:
- Week 1: Components, state, lists, forms (patients page)
- Week 2: Routing + details pages
- Week 3: API integration patterns + loading/error UI
- Week 4: Stretch goals (validation, pagination, conflicts)

============================================================

## 7) Stretch goals (optional)

These are great for stronger students without blocking beginners:
- Prevent overlapping appointments (same patient, same start time)
- Add “Edit appointment” from list page (modal)
- Add pagination for patient list
- Add delete confirmation modal instead of `confirm()`
- Add form validation messages under each field
- Add a reusable `useFetch` custom hook
- Add a “Reports” page (appointments per day)

============================================================

## 8) Troubleshooting

### "CORS error" or requests failing
Make sure backend is running first:
- `npm run dev` inside `backend/`

### Frontend calling wrong port
The frontend uses a Vite proxy:
- see `frontend/vite.config.js`
- ensure backend port is `5050`

### Reset the data
Delete the file:
- `backend/src/db/data.json`
Then restart the backend. It will recreate with sample data.

============================================================

## License
Use freely for teaching and internal training.
