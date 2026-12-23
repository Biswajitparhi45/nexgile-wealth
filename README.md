# Nexgile Wealth (frontend)

React + Vite demo of a wealth management portal. All financial figures are sample data.

## Run it
1. Install Node.js 20 or newer.
2. In this folder run:

       npm install
       npm run dev

3. Open http://localhost:5173 and sign in with any email and a password of 6+ characters.

Production build: `npm run build`, then `npm run preview`.

## Connect Spring Boot
Copy `.env.example` to `.env`, set `VITE_USE_DEMO=false`, and restart.

Endpoints expected under `VITE_API_BASE_URL`:

- `POST /auth/login`, `/auth/register`, `/auth/forgot-password`, `/auth/change-password`
- `PUT /users/me`
- `GET`, `POST`, `PUT /{id}`, `DELETE /{id}` for: assets, liabilities, investments, transactions, goals, notifications, taxRecords, taxDocuments, estatePlans, beneficiaries, donations, contributions, participants, clients, meetings, notes, reports

Login should return `{ name, email, phone, accountType, token }`. Enable CORS for `http://localhost:5173`.
Field names are in `src/data/seed.js`.

## Where things are
- `src/data/resources.js`: table columns and form fields (change these first)
- `src/components/common/ResourceSection.jsx`: add, view, edit, delete, search, pagination
- `src/services/api.js`: Axios setup and demo storage
- `src/context/AppContext.jsx`: login state and toasts

## Demo limits
Login is not real security. No emails are sent, files are not uploaded, and no trades are placed.
Some charts and history (marked demo or illustrative) are fixed sample values.
