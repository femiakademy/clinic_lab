# LAB GUIDE (React JavaScript – Clinic Appointment Manager)

This guide is intentionally detailed so you can run a full training module from it.

============================================================

## Audience / assumptions
This lab assumes students already know:
- basic JavaScript (variables, arrays, objects, functions)
- basic HTML and CSS

This lab teaches:
- React fundamentals
- React Router
- Fetching data from an API
- Common CRUD UI patterns

============================================================

## Lab 0 (Instructor Setup): Run the app and explore it

### Goal
Students should run the system locally, sign in, and click through the UI.

### Steps
1. Start backend
   - `cd backend`
   - `npm install`
   - `npm run dev`
2. Start frontend
   - `cd frontend`
   - `npm install`
   - `npm run dev`
3. Open: http://localhost:5173
4. Sign in with:
   - `instructor@clinic.local`
   - `password123`

### Instructor demo checklist (5–10 minutes)
- Dashboard: counts, upcoming appointments
- Patients: create a patient, search, delete
- Patient details: edit patient
- Appointments: schedule appointment
- Appointment details: edit appointment time

============================================================

## Lab 1: React fundamentals (components + state + lists)

### Focus
- Components
- Props vs state
- Lists and keys
- Basic event handling

### Student tasks
1. Open `frontend/src/pages/PatientsPage.jsx`
2. Identify:
   - state variables (`useState`)
   - effect hook (`useEffect`) fetching patients
   - list rendering (`filtered.map(...)`)
3. Add a new UI component:
   - Create `frontend/src/components/EmptyState.jsx`
   - Display it when `filtered.length === 0`
4. Add a new patient field:
   - Add a “Address” field to the create form
   - Send it to backend in payload
   - Display it in the table or details page

### Expected learning outcomes
Students can explain:
- what state is
- why lists need `key`
- why components should be reusable

============================================================

## Lab 2: Controlled forms + validation

### Focus
- Controlled inputs
- Simple validation
- UX patterns for form errors

### Student tasks
1. Open `frontend/src/utils/validators.js`
2. Add 2 new validators:
   - `isPhone(value)` (basic: digits and dashes)
   - `maxLength(value, n)`
3. In `PatientsPage.jsx`:
   - validate email format (if provided)
   - validate phone format (if provided)
   - show inline errors under the field using `<FormField error="..." />`
4. Disable the Create button when invalid.

### Expected learning outcomes
Students can build forms without uncontrolled inputs and can implement basic validation UX.

============================================================

## Lab 3: React Router (multi-page app)

### Focus
- Routes and navigation
- Layout routes (navbar stays on screen)
- Detail pages and URL params

### Student tasks
1. Open `frontend/src/App.jsx`
2. Identify:
   - `ProtectedRoute`
   - Nested route structure under `AppLayout`
3. Add a new route:
   - `/reports`
4. Create `frontend/src/pages/ReportsPage.jsx` that shows:
   - appointments grouped by day
   - count per day
5. Add nav link to `AppLayout.jsx`

### Expected learning outcomes
Students can build multi-page apps and use `useParams()` for details pages.

============================================================

## Lab 4: API patterns (loading, errors, refactoring)

### Focus
- API abstraction layer
- Consistent error handling
- Derived state using `useMemo`

### Student tasks
1. Open `frontend/src/services/api.js`
2. Add a new helper:
   - `httpText(path)` to fetch non-JSON endpoints (stretch)
3. Improve error handling:
   - In every page, show a nice error card (not just a toast)
4. Refactor duplicated loading UI into a reusable `<LoadingCard />` component.

### Expected learning outcomes
Students understand how to keep fetch logic out of UI components and how to build clean async UX.

============================================================

## Lab 5 (Stretch / Capstone): Business rules

### Focus
- Realistic logic
- Preventing bad data
- Better UX

### Suggested stretch tasks
1. Prevent appointment overlap
   - Same patient
   - Same start time
   - Show error toast if conflict
2. Add appointment duration (30/60 minutes)
3. Add patient “status” (Active/Inactive)
4. Add filter chips:
   - show “Upcoming only” toggle for appointments

============================================================

## Backend extension tasks (Optional)
If you want students to learn more backend fundamentals:
- Add endpoint: `GET /patients/:id/appointments`
- Add endpoint: `POST /users` (create new login users)
- Add server-side validation (email format)

============================================================

## Instructor tips
- Require frequent commits (every lab milestone)
- Require students to explain their component tree out loud
- Make them draw data flow: which component owns which state
- Emphasize: UI state != server state

