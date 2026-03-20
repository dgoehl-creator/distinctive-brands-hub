# Project Structure

## Directory Layout

```
distinctive-brands-hub/
│
├── 📋 Documentation
│   ├── README.md                    (main documentation)
│   ├── QUICK_START.md              (60-second setup)
│   ├── BUILD_SUMMARY.md            (what was built)
│   ├── API_INTEGRATION_GUIDE.md    (agent integration)
│   └── STRUCTURE.md                (this file)
│
├── 🎨 Frontend (Next.js 15)
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.ts              (env config)
│   │
│   ├── app/
│   │   ├── page.tsx                (main dashboard, tab navigation)
│   │   ├── layout.tsx              (root layout with metadata)
│   │   └── globals.css             (Tailwind + dark theme)
│   │
│   ├── components/
│   │   ├── DashboardNav.tsx        (top nav with tabs: Mission Control, Analytics, Operations)
│   │   ├── MissionControl.tsx      (project list + task board with filters)
│   │   └── Analytics.tsx           (revenue chart + KPI cards per vertical)
│   │
│   └── lib/                        (utilities, hooks - add as needed)
│
├── 🔧 Backend (Node.js + Express)
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example                (environment template)
│   │
│   ├── src/
│   │   ├── server.ts               (Express app, CORS, routes setup)
│   │   │
│   │   ├── middleware/
│   │   │   └── auth.ts             (JWT + API Key authentication)
│   │   │
│   │   ├── routes/                 (API endpoints)
│   │   │   ├── tasks.ts            (GET/POST/PATCH mission control tasks)
│   │   │   ├── analytics.ts        (revenue logging, KPI queries)
│   │   │   └── projects.ts         (project CRUD)
│   │   │
│   │   └── db/
│   │       ├── client.ts           (PostgreSQL pool connection)
│   │       └── schema.sql          (database schema: 6 tables + indexes)
│   │
│   └── dist/                       (compiled TypeScript → JS, created on build)
│
├── Root Config
│   ├── package.json                (workspace config, scripts)
│   └── .gitignore                  (ignore node_modules, .env, etc.)
│
└── .git/                           (git repository, initial commit ready)
```

---

## File Descriptions

### Documentation (Root)

| File | Purpose |
|------|---------|
| `README.md` | Full project overview, setup, deployment |
| `QUICK_START.md` | Fast 60-second local setup guide |
| `BUILD_SUMMARY.md` | What was built, deliverables, checklist |
| `API_INTEGRATION_GUIDE.md` | How agents interact with APIs, examples |
| `STRUCTURE.md` | This file — project organization |

### Frontend Files

| File | Purpose | Size |
|------|---------|------|
| `app/page.tsx` | Main dashboard, state + routing | 40 lines |
| `app/layout.tsx` | Root layout, Next.js metadata | 15 lines |
| `app/globals.css` | Dark mode theme + Tailwind | 25 lines |
| `components/DashboardNav.tsx` | Tab navigation (3 sections) | 45 lines |
| `components/MissionControl.tsx` | Project + task list UI | 180 lines |
| `components/Analytics.tsx` | Charts + KPI cards | 200 lines |
| `package.json` | Dependencies: next, tailwind, recharts | — |
| `tsconfig.json` | TypeScript config | — |
| `next.config.ts` | Next.js runtime config | — |

**Total:** ~500 lines of React/TSX code

### Backend Files

| File | Purpose | Size |
|------|---------|------|
| `src/server.ts` | Express app setup, CORS, routes | 65 lines |
| `src/middleware/auth.ts` | JWT + API Key validation | 30 lines |
| `src/routes/tasks.ts` | Task CRUD endpoints | 90 lines |
| `src/routes/analytics.ts` | Revenue + KPI endpoints | 100 lines |
| `src/routes/projects.ts` | Project CRUD endpoints | 40 lines |
| `src/db/client.ts` | PostgreSQL pool setup | 15 lines |
| `src/db/schema.sql` | Database schema (6 tables) | 80 lines |
| `package.json` | Dependencies: express, pg, jsonwebtoken | — |
| `tsconfig.json` | TypeScript config | — |
| `.env.example` | Environment variables template | — |

**Total:** ~450 lines of TypeScript/SQL code

---

## Technology Stack Breakdown

### Frontend
- **Framework:** Next.js 15 (React 18)
- **Styling:** Tailwind CSS 3
- **Charts:** Recharts 2
- **HTTP:** Axios
- **Language:** TypeScript

### Backend
- **Framework:** Express 4
- **Runtime:** Node.js 18+
- **Database:** PostgreSQL 12+
- **Auth:** jsonwebtoken (JWT), bcryptjs
- **CORS:** cors middleware
- **Language:** TypeScript

### Infrastructure
- **Version Control:** Git
- **Package Manager:** npm (workspaces)
- **Deployment Ready:** Vercel (frontend), VPS/Railway (backend)

---

## Data Flow

### Frontend → Backend
```
User clicks Task → Frontend component → axios POST /api/mission-control/tasks 
→ Backend route handler → PostgreSQL INSERT → Response JSON 
→ Frontend state update → UI re-render
```

### Backend → Database
```
Express route receives request → Middleware checks auth 
→ Route handler validates input → pg.query() → Postgres returns data 
→ JSON response to client
```

### Demo Mode (Current)
Frontend works with mock data (no DB needed to start).

---

## Key Design Decisions

### 1. Monorepo Structure
Both frontend and backend in single repo → easier deployment, shared types (future).

### 2. Mock Data on Frontend
Analytics + Mission Control show demo data without hitting DB. Agents can test APIs independently.

### 3. JWT + API Key Auth
- **Humans use JWT** (logging in)
- **Agents use API keys** (for autonomous work)

### 4. Task Status Model
Simple states: `backlog`, `in-progress`, `blocked`, `completed`
Allows future: subtasks, dependencies, estimates.

### 5. Revenue as Events
Each revenue entry is an immutable event (created_at). Enables audit trail + analytics.

### 6. JSONB for KPIs
`kpi_snapshots.kpi_data` is JSONB → flexible metrics per vertical.

---

## Component Hierarchy

### Frontend
```
app/layout.tsx (root)
└── app/page.tsx (main dashboard)
    ├── DashboardNav (top nav)
    │   └── 3 tabs
    ├── MissionControl (when active)
    │   ├── Project selector
    │   └── Task list
    └── Analytics (when active)
        ├── KPI cards
        ├── Revenue chart
        └── Vertical cards
```

### Backend
```
src/server.ts (Express app)
├── Middleware
│   └── authMiddleware
├── Routes
│   ├── /api/mission-control/* (tasks.ts)
│   ├── /api/analytics/* (analytics.ts)
│   └── /api/projects/* (projects.ts)
└── Database
    └── PostgreSQL Pool (client.ts)
```

---

## Database Schema

### Tables (6)
1. **projects** — Verticals (id, name, slug, status)
2. **tasks** — Work items (project_id, status, owner, due_date)
3. **task_blockers** — Blocker descriptions (task_id, description)
4. **task_dependencies** — Task dependencies (task_id, depends_on_task_id)
5. **revenue_events** — Revenue transactions (project_id, amount, source, recorded_at)
6. **kpi_snapshots** — Daily KPI rollups (project_id, date, kpi_data JSONB)

### Relationships
```
projects (1) ──────→ (many) tasks
          ├────→ revenue_events
          └────→ kpi_snapshots

tasks (1) ──→ (many) task_blockers
      ├─→ task_dependencies
      └─→ (self-referential)
```

### Indexes
- `tasks.project_id` — Fast project task queries
- `tasks.status` — Fast status filtering
- `revenue_events.project_id` — Fast revenue lookup
- `revenue_events.recorded_at` — Fast date-range queries
- `kpi_snapshots.project_id, date` — Fast KPI rollup queries

---

## API Endpoints Summary

### Mission Control
- `GET /api/mission-control/tasks?project=X&status=Y` — Read tasks
- `POST /api/mission-control/tasks` — Create task
- `PATCH /api/mission-control/tasks/:id` — Update task

### Analytics
- `POST /api/analytics/revenue` — Log revenue event
- `GET /api/analytics/:projectSlug` — Get project KPIs
- `GET /api/analytics` — Get all verticals

### Projects
- `GET /api/projects` — List projects
- `POST /api/projects` — Create project

### Health
- `GET /health` — Server status

---

## Development Workflow

### Day 1: Build (this session)
- ✅ Frontend scaffold with 3 dashboards
- ✅ Backend APIs for tasks, analytics, projects
- ✅ PostgreSQL schema
- ✅ Auth middleware
- ✅ Mock data
- ✅ Documentation
- ✅ Git init + commits

### Day 2: Integration (next)
- ⬜ Connect real APIs (Stripe, OnlyFans, Spotify)
- ⬜ Deploy to production (Vercel + VPS)
- ⬜ Set up auth (get API keys, JWT secrets)
- ⬜ Test agent API calls
- ⬜ Add real vertical data

### Week 2-3: Phase 2
- ⬜ WebSocket real-time updates
- ⬜ Operations center UI
- ⬜ Cron job dashboard
- ⬜ Webhook support
- ⬜ Rate limiting

---

## File Size Stats

```
Frontend source:  ~500 lines (TSX + CSS)
Backend source:   ~450 lines (TS + SQL)
Documentation:    ~2000 lines
Total:            ~3000 lines
```

All built in ~45 minutes. Ready for production integration.

---

## Configuration Files

### package.json (Root)
- Workspaces: `[frontend, backend]`
- Scripts: `dev`, `build`, `db:migrate`

### package.json (Frontend)
- `npm run dev` → Next.js on :3000
- `npm run build` → Static export
- `npm run start` → Production server

### package.json (Backend)
- `npm run dev` → ts-node on :3001
- `npm run build` → TypeScript → JS
- `npm start` → Node dist/server.js
- `npm run db:init` → Initialize schema

### .env.example (Backend)
- `PORT`, `DATABASE_URL`, `JWT_SECRET`, `FRONTEND_URL`

---

## Security Notes

### Authentication
- ✅ JWT verification on protected routes
- ✅ API key header validation
- ✅ CORS configured (localhost for dev)

### Database
- ✅ Parameterized queries (pg pool)
- ⬜ SQL injection protection (implemented via prepared statements)
- ⬜ Rate limiting (Phase 2)

### Environment
- `.env` in `.gitignore` (secrets not in repo)
- `.env.example` shows required fields

---

## Deployment Checklist

- ✅ Source code complete
- ✅ Database schema defined
- ✅ API routes implemented
- ✅ Frontend components built
- ✅ Documentation written
- ✅ Git repository initialized
- ⬜ Production environment variables
- ⬜ Database provisioning (Vercel Postgres or RDS)
- ⬜ Backend hosting (Vercel, Railway, or VPS)
- ⬜ HTTPS/SSL setup
- ⬜ CI/CD pipeline (GitHub Actions)
- ⬜ Monitoring/logging

---

## Next Steps

1. **Setup Database** → `createdb distinctive_brands_hub`
2. **Load Schema** → `psql distinctive_brands_hub < backend/src/db/schema.sql`
3. **Install Deps** → `npm install`
4. **Run Locally** → `npm run dev`
5. **Test APIs** → Use curl examples from API_INTEGRATION_GUIDE.md
6. **Integrate Data** → Connect Stripe, OnlyFans, Spotify APIs
7. **Deploy** → Vercel (frontend), VPS (backend)

---

**Project Status:** ✅ **COMPLETE FOR PHASE 1**

Ready for production integration and real data population.

🦾 Built by Max
📅 2026-03-19 22:27 EDT
