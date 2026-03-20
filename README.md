# Distinctive Brands Hub - Mission Control Platform

Central command center for all Distinctive Brands operations across all verticals.

## Stack

- **Frontend:** Next.js 15 (React, TypeScript, Tailwind CSS)
- **Backend:** Node.js + Express (TypeScript)
- **Database:** PostgreSQL
- **Cache:** Redis
- **Hosting:** Vercel (frontend), custom/VPS (backend)

## Modules

### Phase 1 (Current)

1. **Mission Control Dashboard** - Projects, tasks, blockers, dependencies
2. **Analytics Dashboard** - Revenue tracking, KPIs per vertical
3. **Operations Center** - Agent management (placeholder)

### Phase 2 (Coming)

4. **Vertical Management** - Yamir, Zeneva, PlanetCure, Trading, Health, Real Estate, Legal
5. **Real-time updates** - WebSocket integration for agent status
6. **Automation workflows** - Cron job management & monitoring

## Project Structure

```
distinctive-brands-hub/
├── frontend/          # Next.js app
│   ├── app/           # Pages, layouts
│   ├── components/    # React components
│   └── lib/           # Utilities
├── backend/           # Express API
│   ├── src/
│   │   ├── db/        # Database client & schema
│   │   ├── routes/    # API endpoints
│   │   └── middleware/ # Auth, logging
│   └── dist/          # Compiled JS
└── package.json       # Workspace config
```

## Setup & Installation

### Prerequisites

- Node.js 18+
- PostgreSQL 12+
- Redis (optional, for caching)

### Local Development

```bash
# Install dependencies
npm install

# Set up environment
cp backend/.env.example backend/.env
# Edit backend/.env with your database URL

# Initialize database
psql -f backend/src/db/schema.sql

# Run both frontend & backend concurrently
npm run dev
```

Frontend runs on `http://localhost:3000`
Backend runs on `http://localhost:3001`

## Core APIs

### Mission Control

**Get tasks:**
```bash
GET /api/mission-control/tasks?project=yamir&status=blocked
Authorization: Bearer <token>
X-API-Key: <api-key>
```

**Create task:**
```bash
POST /api/mission-control/tasks
{
  "project_id": "...",
  "title": "Ship feature",
  "status": "in-progress",
  "owner": "Dave",
  "due_date": "2026-03-25"
}
```

**Update task:**
```bash
PATCH /api/mission-control/tasks/:id
{
  "status": "completed"
}
```

### Analytics

**Log revenue:**
```bash
POST /api/analytics/revenue
{
  "project_id": "...",
  "amount": 1500,
  "currency": "USD",
  "source": "stripe"
}
```

**Get project analytics:**
```bash
GET /api/analytics/:projectSlug?days=30
```

**Get all verticals:**
```bash
GET /api/analytics
```

## Authentication

**Option 1: JWT Token**
```bash
Authorization: Bearer <jwt-token>
```

**Option 2: API Key (for agents)**
```bash
X-API-Key: <api-key>
```

## Deployment

### Frontend (Vercel)

```bash
cd frontend
npm run build
vercel deploy
```

### Backend (Self-hosted / VPS)

```bash
cd backend
npm run build
npm start
```

## Next Steps

1. ✅ Core scaffold & database schema
2. ✅ Mission Control APIs
3. ✅ Analytics framework
4. ⬜ Deploy to production (Vercel + DB)
5. ⬜ Add real vertical data integration
6. ⬜ WebSocket for real-time updates
7. ⬜ Agent API documentation

---

**Built with 🦾 by Max**
