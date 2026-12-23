<div align="center">
 
# ReAgent AI
 
**An AI agent platform that doesn't just perform tasks. It notices when something goes wrong and tries to fix it.**
 
[![Live Demo](https://img.shields.io/badge/Live%20Demo-reagent--frontend.vercel.app-7C5CFA?style=for-the-badge&logo=vercel&logoColor=white)](https://reagent-frontend.vercel.app)
 
![React](https://img.shields.io/badge/React-JavaScript-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-build-646CFF?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer-Motion-0055FF?logo=framer&logoColor=white)
![Status](https://img.shields.io/badge/status-frontend%20prototype-F59E0B)
 
</div>
 
> **Important:** this repository is a **frontend prototype**. Every task, result and recovery you see is **simulated demo data** generated in JavaScript. No AI model, document analysis or backend is connected yet. The interface is built so that real backend responses can replace the simulation later.
 
---
 
## Table of contents
 
1. [What is ReAgent AI?](#what-is-reagent-ai)
2. [Features](#features)
3. [How the agent is meant to work](#how-the-agent-is-meant-to-work)
4. [System architecture](#system-architecture)
5. [Task lifecycle](#task-lifecycle)
6. [Demo scenarios](#demo-scenarios)
7. [What is real and what is simulated](#what-is-real-and-what-is-simulated)
8. [Tech stack](#tech-stack)
9. [Project structure](#project-structure)
10. [Getting started](#getting-started)
11. [Environment variables](#environment-variables)
12. [Backend integration guide](#backend-integration-guide)
13. [Proposed API contract](#proposed-api-contract)
14. [Deployment](#deployment)
15. [Team workflow](#team-workflow)
16. [Roadmap](#roadmap)
17. [Troubleshooting](#troubleshooting)
 
---
 
## What is ReAgent AI?
 
ReAgent AI is an intelligent agent platform. A user describes a task (for example, "analyse this PDF and summarise the important findings"), and the agent:
 
1. understands the request,
2. breaks it into steps,
3. executes each step while **monitoring itself**,
4. detects errors or unexpected results,
5. diagnoses the problem and **attempts to correct it**,
6. retries the failed step when appropriate,
7. validates the output, and
8. delivers the result, or explains clearly what went wrong if recovery fails.
 
**This self-healing behaviour is the main idea of the project.** The frontend is designed to make that process visible to the user.
 
---
 
## Features
 
| Area | What you can do |
|---|---|
| **Overview** | Welcome screen, large task input, six quick actions, drag-and-drop upload, demo KPI cards, recent activity |
| **AI Workspace** | Chat-style interface, attach documents, live execution panel with a workflow diagram and six step statuses |
| **Self-healing** | Animated failure detection and recovery sequence, with success and failure outcomes |
| **Recovery Center** | Replay the recovery sequence and review the last recovery summary |
| **Documents** | Real browser-side file selection and drag-and-drop for PDF, DOCX and TXT, with file details and delete |
| **My Tasks** | Task cards, details popup, "Run again" |
| **Activity History** | Search, status filters (All, Completed, Recovered, Failed, Running), details popup |
| **Settings** | Model and preference placeholders, saved locally, reset demo data |
| **UX** | Animated sidebar, page transitions, toasts, skeleton-style states, responsive layout, reduced-motion support |
 
---
 
## How the agent is meant to work
 
This is the **intended** workflow the interface visualises. The prototype simulates it; a real backend would execute it.
 
```mermaid
flowchart TD
    A([User request]) --> B[Task understanding]
    B --> C[Planning]
    C --> D[Execution]
    D --> E{Monitoring: error detected?}
    E -- "No" --> F[Validation]
    E -- "Yes" --> R1[Diagnose the failure]
    R1 --> R2[Prepare a correction]
    R2 --> R3[Retry the failed step]
    R3 --> R4{Retry succeeded?}
    R4 -- "Yes" --> F
    R4 -- "No, attempts left" --> R1
    R4 -- "No, limit reached" --> X[Explain the problem clearly<br/>Retry or continue manually]
    F --> G([Final output])
 
    style R1 fill:#3b2a05,stroke:#fbbf24,color:#fff
    style R2 fill:#3b2a05,stroke:#fbbf24,color:#fff
    style R3 fill:#3b2a05,stroke:#fbbf24,color:#fff
    style X fill:#3b0a0a,stroke:#f87171,color:#fff
    style G fill:#052e1b,stroke:#34d399,color:#fff
```
 
---
 
## System architecture
 
How the frontend is organised today, and where the future backend plugs in.
 
```mermaid
flowchart LR
    subgraph Browser["Browser (this repository)"]
        UI["React pages and components"]
        CTX["AppContext<br/>tasks, documents, scenario, toasts"]
        HOOK["useAgentRun hook<br/>run state machine"]
        API["services/api.js<br/>single API layer"]
        LS[("localStorage<br/>tasks, last recovery, settings")]
    end
 
    SIM["Demo simulator<br/>VITE_USE_MOCK=true"]
    BE["Backend API<br/>planned, not built yet"]
    AG["AI agent workflow<br/>planned, not built yet"]
 
    UI --> CTX
    UI --> HOOK
    HOOK --> CTX
    CTX --> LS
    HOOK -. "today" .-> SIM
    HOOK -. "later" .-> API
    API -- "HTTP / JSON" --> BE
    BE --> AG
 
    style SIM fill:#3b2a05,stroke:#fbbf24,color:#fff
    style BE fill:#1e1b4b,stroke:#818cf8,color:#fff,stroke-dasharray: 5 5
    style AG fill:#1e1b4b,stroke:#818cf8,color:#fff,stroke-dasharray: 5 5
```
 
### Component tree
 
```mermaid
flowchart TD
    M["main.jsx"] --> R["BrowserRouter"]
    R --> P["AppProvider (context)"]
    P --> A["App.jsx (routes)"]
    A --> L["Layout<br/>sidebar, top bar, scenario switch"]
    L --> O["Overview"]
    L --> W["Workspace"]
    L --> T["Tasks"]
    L --> D["Documents"]
    L --> H["History"]
    L --> RC["Recovery"]
    L --> S["Settings"]
    W --> EP["ExecutionPanel<br/>workflow nodes, steps, recovery box"]
    W --> RS["ResultCard<br/>summary, chart, actions"]
    T --> MD["Modal"]
    H --> MD
```
 
---
 
## Task lifecycle
 
Each step of a task moves through these states (shown in the Execution Panel).
 
```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Running: step starts
    Running --> Completed: step succeeds
    Running --> Failed: error detected
    Failed --> Recovering: recovery starts
    Recovering --> Completed: recovery succeeds
    Recovering --> Failed: recovery unsuccessful
    Completed --> [*]
    Failed --> [*]: explained to the user
```
 
---
 
## Demo scenarios
 
The **top bar** has a switch that decides what the *next* task will play. All three are simulated.
 
| Scenario | What happens | What you see |
|---|---|---|
| **Success** | All six steps complete | Result card with summary, chart and actions |
| **Recovered** | Step 3 fails, recovery runs, task completes | Amber recovery panel, then "Recovery successful!" (labelled simulated), then the result |
| **Failed** | Step 3 fails, recovery is unsuccessful | "I couldn't resolve this automatically", a plain explanation, **Retry** and **Continue manually** |
 
The six execution steps are: *Understanding the task, Reading the uploaded document, Extracting relevant information, Analysing the content, Validating the output, Preparing the final response.*
 
The six recovery stages are: *Error detected, Analysing the failure, Identifying the possible cause, Preparing a correction, Retrying the failed operation, Validating the result.*
 
---
 
## What is real and what is simulated
 
| Feature | Status |
|---|---|
| Navigation, animations, layout, responsive design | Real |
| File selection and drag-and-drop (PDF, DOCX, TXT) | Real (browser only) |
| File name, size and modified date | Real |
| Text preview of `.txt` files | Real (first 2,000 characters) |
| Task history, settings, last recovery | Real, stored in `localStorage` |
| Copy result, download result as `.txt` | Real |
| Task execution and its steps | **Simulated** |
| Failure detection, diagnosis and recovery | **Simulated** |
| Document analysis (PDF and DOCX content) | **Not implemented** |
| Result content (summary, findings, chart) | **Demo content written in code** |
| Export as PDF | **Not implemented** |
| AI model calls and backend API | **Not implemented** |
 
The interface labels simulated recovery as **"Simulated, not backend-confirmed"**. A recovery should only be presented as real when the backend sends `recovery.confirmed === true`.
 
---
 
## Tech stack
 
| Purpose | Technology |
|---|---|
| UI library | React (JavaScript, not TypeScript) |
| Build tool | Vite |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Charts | Recharts |
| Routing | React Router |
| HTTP client | Axios (prepared in `services/api.js`) |
| Hosting | Vercel |
 
---
 
## Project structure
 
```
reagent-frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── agent/
│   │   │   └── ExecutionPanel.jsx     # workflow nodes, step list, recovery box
│   │   ├── layout/
│   │   │   └── Layout.jsx             # animated sidebar, top bar, scenario switch
│   │   ├── results/
│   │   │   └── ResultCard.jsx         # summary, chart, copy / download actions
│   │   └── ui/
│   │       ├── index.jsx              # Badge, StatusBadge, Button, Card
│   │       └── Modal.jsx
│   ├── context/
│   │   └── AppContext.jsx             # tasks, documents, scenario, toasts
│   ├── data/
│   │   └── demo.js                    # seed tasks, step and stage names
│   ├── hooks/
│   │   └── useAgentRun.js             # simulated run state machine
│   ├── pages/
│   │   ├── Overview.jsx
│   │   ├── Workspace.jsx
│   │   ├── Tasks.jsx
│   │   ├── Documents.jsx
│   │   ├── History.jsx
│   │   ├── Recovery.jsx
│   │   └── Settings.jsx
│   ├── services/
│   │   └── api.js                     # the ONLY place for backend calls
│   ├── App.jsx                        # routes
│   ├── main.jsx
│   └── index.css                      # Tailwind import and global styles
├── .env.example
├── vercel.json                        # SPA rewrite so page refresh works
├── vite.config.js
└── package.json
```
 
---
 
## Getting started
 
**Requirements:** Node.js 20 or newer, and Git.
 
```bash
# 1. Clone
git clone https://github.com/vaishnavi14705/reagent-frontend.git
cd reagent-frontend
 
# 2. Install dependencies
npm install
 
# 3. Create your local environment file
#    Windows (PowerShell):  Copy-Item .env.example .env
#    Mac / Linux:           cp .env.example .env
 
# 4. Start the dev server
npm run dev
```
 
Open **http://localhost:5173**.
 
| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run the linter |
 
---
 
## Environment variables
 
Create a `.env` file in the project root (copy it from `.env.example`). Never commit `.env`.
 
| Variable | Default | Meaning |
|---|---|---|
| `VITE_API_URL` | `http://localhost:8000` | Base URL of the backend API |
| `VITE_USE_MOCK` | `true` | `true` uses the demo simulator, `false` is for real backend calls |
 
Do not put secrets in `VITE_` variables. Everything with that prefix is visible in the browser.
 
---
 
## Backend integration guide
 
For the backend team. The frontend is prepared so that nothing in the UI needs rewriting.
 
1. All HTTP calls live in **`src/services/api.js`**. Do not call the backend from components.
2. Today `useAgentRun.js` simulates a run. To go live, replace its simulation with: create a task, then poll the task status and map the response to the run state shown by `ExecutionPanel`.
3. Set `VITE_USE_MOCK=false` and `VITE_API_URL` to the backend URL.
4. The backend must allow the frontend origin through **CORS** (`http://localhost:5173` for development, and the deployed URL in production).
5. Recovery must only be shown as real when the backend returns `recovery.confirmed === true`.
 
```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant F as Frontend
    participant B as Backend API
    participant A as AI agent
 
    U->>F: Describe a task, attach a document
    F->>B: POST /documents (multipart)
    B-->>F: documentId, status
    F->>B: POST /tasks (prompt, documentIds)
    B-->>F: taskId
    B->>A: Start the agent workflow
 
    loop Poll every 1 to 2 seconds
        F->>B: GET /tasks/{taskId}
        B-->>F: status, currentStep, steps[], recovery?
        F-->>U: Update the execution panel
    end
 
    Note over A,B: If a step fails, the agent diagnoses and retries
    B-->>F: status=completed, recovery.confirmed=true, output
    F-->>U: Show "Recovered" and the result card
```
 
---
 
## Proposed API contract
 
> This is a **proposal** for the backend team to review. **No endpoint exists yet.** Names and fields can change once agreed.
 
| Method | Path | Purpose |
|---|---|---|
| `POST` | `/tasks` | Create and start a task |
| `GET` | `/tasks/{id}` | Get status, current step, error, recovery and output |
| `POST` | `/documents` | Upload a document (multipart) |
| `GET` | `/documents/{id}` | Get document processing status |
 
**`POST /tasks`**
 
```json
{
  "prompt": "Analyse this PDF and summarise the important findings.",
  "documentIds": ["doc_123"]
}
```
 
Response: `{ "taskId": "task_456" }`
 
**`GET /tasks/{id}`**
 
```json
{
  "taskId": "task_456",
  "status": "running",
  "currentStep": 2,
  "steps": [
    { "name": "Understanding the task", "status": "completed" },
    { "name": "Reading the uploaded document", "status": "completed" },
    { "name": "Extracting relevant information", "status": "recovering" }
  ],
  "error": {
    "step": "Extracting relevant information",
    "message": "The document text could not be read."
  },
  "recovery": {
    "status": "in_progress",
    "attempts": 1,
    "maxAttempts": 2,
    "confirmed": false
  },
  "output": null
}
```
 
| Field | Allowed values |
|---|---|
| `status` | `pending`, `running`, `completed`, `failed` |
| `steps[].status` | `pending`, `running`, `completed`, `failed`, `recovering` |
| `recovery.status` | `in_progress`, `succeeded`, `failed` |
| `recovery.confirmed` | `true` only when the backend itself verified the recovery |
 
---
 
## Deployment
 
The app is deployed on **Vercel** from the `main` branch. Every `git push` triggers a new deployment.
 
| Setting | Value |
|---|---|
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variables | `VITE_API_URL`, `VITE_USE_MOCK` (set them when a real backend exists) |
 
`vercel.json` rewrites every route to `index.html`, so refreshing a page such as `/workspace` does not return a 404.
 
---
 
## Team workflow
 
```mermaid
gitGraph
    commit id: "main: stable"
    branch feature/frontend-ui
    checkout feature/frontend-ui
    commit id: "UI change"
    commit id: "fix"
    checkout main
    branch feature/backend-api
    checkout feature/backend-api
    commit id: "API endpoint"
    checkout main
    merge feature/frontend-ui id: "PR merged"
    merge feature/backend-api id: "integration"
```
 
1. Create a branch for each task: `git checkout -b feature/short-name`
2. Commit small, clear changes: `git commit -m "describe the change"`
3. Push the branch and open a **Pull Request** into `main`.
4. Someone else reviews, then merge. Avoid pushing directly to `main`.
 
---
 
## Roadmap
 
- [x] React project setup (Vite, Tailwind, Framer Motion, Router)
- [x] Animated layout, sidebar and routing
- [x] Overview, AI Workspace, Documents, Tasks, History, Recovery Center, Settings
- [x] Three simulated scenarios (success, recovered, failed)
- [x] Live deployment on Vercel
- [ ] Agree the API contract with the backend team
- [ ] Connect `services/api.js` to the real backend
- [ ] Replace the simulation in `useAgentRun.js` with real status polling
- [ ] Show recovery as real only when `recovery.confirmed` is `true`
- [ ] Real document processing status
- [ ] Light theme
- [ ] Export result as PDF
- [ ] Automated tests
 
---
 
## Troubleshooting
 
| Problem | Fix |
|---|---|
| Blank page or red error overlay | Open the browser console (F12) and read the first red error. Make sure every file is saved. |
| `Failed to resolve import "@/..."` | Check the `@` alias in `vite.config.js` and that the file exists with the exact name and case. |
| Tailwind classes have no effect | Make sure `src/index.css` starts with `@import "tailwindcss";` and `vite.config.js` includes `tailwindcss()`. Restart `npm run dev`. |
| 404 when refreshing a page on Vercel | Check that `vercel.json` exists and is valid JSON saved without a BOM. |
| `.env` changes are ignored | Restart the dev server after editing `.env`. |
| Browser blocks file download in the hosted preview | Use the app locally, or in a normal browser tab on the deployed site. |
 
---
 
<div align="center">
 
**ReAgent AI** · Frontend prototype · All results are simulated demo data
 
</div>
 
