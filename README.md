$readme = @'
# ReAgent AI

An AI agent platform frontend that monitors its own execution, detects failures and attempts recovery.

**Live demo:** https://reagent-frontend.vercel.app

> This is a frontend prototype. All tasks, results and recoveries are **simulated demo data**. No AI model or backend is connected yet.

## Pages

Overview, AI Workspace, My Tasks, Documents, Activity History, Recovery Center, Settings.
The top bar switches between three simulated scenarios: Success, Recovered, Failed.

## Tech stack

React (JavaScript), Vite, Tailwind CSS, Framer Motion, Lucide icons, Recharts, React Router, Axios.

## Run locally

    git clone https://github.com/vaishnavi14705/reagent-frontend.git
    cd reagent-frontend
    npm install
    Copy-Item .env.example .env
    npm run dev

Then open http://localhost:5173

## Backend integration

All API calls live in `src/services/api.js`. Mock mode is controlled by `VITE_USE_MOCK` in `.env`.
Proposed endpoints (not implemented yet): `POST /tasks`, `GET /tasks/{id}`, `POST /documents`.
Recovery is shown as real only when the backend returns `recovery.confirmed === true`.
'@
[System.IO.File]::WriteAllText("$PWD\README.md", $readme, (New-Object System.Text.UTF8Encoding($false)))
git add .
git commit -m "Add README with live demo link"
git push
