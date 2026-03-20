# Quick Start Guide

## 60-Second Local Setup

```bash
# 1. Navigate to project
cd /Users/max/.openclaw/workspace/distinctive-brands-hub

# 2. Install all dependencies
npm install

# 3. (Optional: if you want real DB)
# createdb distinctive_brands_hub
# psql distinctive_brands_hub < backend/src/db/schema.sql

# 4. Run both servers
npm run dev
```

**Done!** Open:
- Frontend: `http://localhost:3000` 🎯
- Backend: `http://localhost:3001/health` ✅

---

## What You'll See

### Frontend (localhost:3000)
- **Mission Control Tab** (default)
  - Left sidebar: 7 projects (Yamir, OnlyFans/Zeneva, PlanetCure, etc.)
  - Center: Task list for selected project
  - Each task shows: title, status badge, owner, due date, blockers
  
- **Analytics Tab**
  - KPI cards: Total revenue, growth rate, active verticals
  - 5-day revenue trend chart (Recharts)
  - Detailed metrics for each vertical
  - Color-coded by project

- **Operations Tab** (placeholder for Phase 2)

### Backend (localhost:3001)
- `/health` → `{"status":"ok"}`
- All APIs require auth:
  - Bearer token (JWT)
  - OR X-API-Key header

---

## Testing the API

### Get Tasks (Agents)
```bash
curl "http://localhost:3001/api/mission-control/tasks?project=yamir&status=blocked" \
  -H "X-API-Key: test-key"
```

### Log Revenue
```bash
curl -X POST "http://localhost:3001/api/analytics/revenue" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: test-key" \
  -d '{
    "project_id": "550e8400-e29b-41d4-a716-446655440000",
    "amount": 1500,
    "source": "stripe"
  }'
```

### Get Analytics
```bash
curl "http://localhost:3001/api/analytics?days=30" \
  -H "X-API-Key: test-key"
```

---

## Key Files to Know

| Path | Purpose |
|------|---------|
| `frontend/app/page.tsx` | Main dashboard |
| `frontend/components/MissionControl.tsx` | Task board component |
| `frontend/components/Analytics.tsx` | Charts & KPIs |
| `backend/src/server.ts` | Express server & routes |
| `backend/src/db/schema.sql` | Database tables |
| `backend/src/middleware/auth.ts` | Auth logic (JWT + API Key) |

---

## Demo Data

All displayed on frontend without hitting DB:

**Verticals:**
- Yamir (music) — 8 tasks, $2.4K MRR
- OnlyFans/Zeneva — 5 tasks, $8.5K MRR ⭐
- PlanetCure (health) — 12 tasks, $3.2K MRR
- Trading — 3 tasks, $12.5K MRR ⭐
- Legal — 4 tasks, $0 (pipeline)
- Health — 6 tasks, $0 (pipeline)
- Real Estate — 7 tasks, $0 (data ready)

**Total displayed revenue: $26.6K**

---

## Common Commands

```bash
# Install deps
npm install

# Run dev (both servers)
npm run dev

# Build everything
npm run build

# Just frontend
cd frontend && npm run dev

# Just backend
cd backend && npm run dev

# Check git status
git status

# View logs (if running in background)
tail -f logs/backend.log
```

---

## Environment Variables

**Backend (.env)** — defaults work locally:
```
PORT=3001
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/distinctive_brands_hub
JWT_SECRET=dev-secret
FRONTEND_URL=http://localhost:3000
```

No `.env` needed for frontend in dev.

---

## To Deploy (Coming Soon)

**Frontend:**
```bash
cd frontend
npm run build
vercel deploy
```

**Backend:**
```bash
cd backend
npm run build
# Copy dist/ to VPS
# Set env vars (DATABASE_URL, JWT_SECRET)
# npm start
```

---

## Need Help?

- **Frontend issues?** Check `frontend/app/page.tsx` — all components there
- **API not responding?** Check `backend/src/server.ts` — check logs
- **Database?** Schema in `backend/src/db/schema.sql`
- **Auth?** Middleware in `backend/src/middleware/auth.ts`

---

**Status:** ✅ Fully functional
**Next:** Real data integration + production deploy
