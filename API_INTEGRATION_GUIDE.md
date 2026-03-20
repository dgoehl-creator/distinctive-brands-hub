# API Integration Guide for Agents

This guide shows how autonomous agents can interact with the Distinctive Brands Hub platform.

---

## Authentication

All API endpoints require **one** of:

### Option 1: API Key (Recommended for Agents)
```bash
X-API-Key: your-api-key-here
```

### Option 2: JWT Bearer Token
```bash
Authorization: Bearer <jwt-token>
```

**For agents:** Use API key in header.

---

## Mission Control APIs

### 1. Get Tasks (with Filters)

**Endpoint:** `GET /api/mission-control/tasks`

**Query Parameters:**
- `project` (optional) — project slug (e.g., "yamir", "zeneva")
- `status` (optional) — "blocked", "in-progress", "completed", "backlog"
- `owner` (optional) — task owner name

**Example:**
```bash
curl "http://localhost:3001/api/mission-control/tasks?project=yamir&status=blocked" \
  -H "X-API-Key: your-api-key"
```

**Response:**
```json
[
  {
    "id": "uuid",
    "project_id": "uuid",
    "title": "Fix social media strategy",
    "description": "Update strategy based on latest metrics",
    "status": "blocked",
    "owner": "Max",
    "due_date": "2026-03-25T00:00:00Z",
    "created_at": "2026-03-19T22:00:00Z",
    "updated_at": "2026-03-19T22:00:00Z",
    "project_slug": "yamir"
  }
]
```

**Use case:** Agents check what's blocking their projects, identify bottlenecks, escalate to Dave.

---

### 2. Create Task

**Endpoint:** `POST /api/mission-control/tasks`

**Body:**
```json
{
  "project_id": "uuid-of-project",
  "title": "Launch new feature",
  "description": "Implement API endpoint for X",
  "status": "backlog",
  "owner": "Max",
  "due_date": "2026-04-01T00:00:00Z"
}
```

**Example:**
```bash
curl -X POST "http://localhost:3001/api/mission-control/tasks" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: your-api-key" \
  -d '{
    "project_id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Complete physician recruitment",
    "status": "in-progress",
    "owner": "Dave",
    "due_date": "2026-03-22"
  }'
```

**Response:**
```json
{
  "id": "new-uuid",
  "project_id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Complete physician recruitment",
  "status": "in-progress",
  "owner": "Dave",
  "due_date": "2026-03-22T00:00:00Z",
  "created_at": "2026-03-19T22:15:00Z",
  "updated_at": "2026-03-19T22:15:00Z"
}
```

**Use case:** Agents create tasks as they discover work (e.g., "physician recruitment blocked by landing page").

---

### 3. Update Task Status

**Endpoint:** `PATCH /api/mission-control/tasks/:id`

**Body (all optional):**
```json
{
  "status": "completed",
  "owner": "New Owner",
  "due_date": "2026-03-30",
  "description": "Updated description"
}
```

**Example:**
```bash
curl -X PATCH "http://localhost:3001/api/mission-control/tasks/550e8400-e29b-41d4-a716-446655440000" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: your-api-key" \
  -d '{
    "status": "completed"
  }'
```

**Response:** Updated task object.

**Status values:** `blocked`, `in-progress`, `completed`, `backlog`

**Use case:** Agents mark tasks done, update status, or reassign ownership.

---

## Analytics APIs

### 4. Log Revenue Event

**Endpoint:** `POST /api/analytics/revenue`

**Body:**
```json
{
  "project_id": "uuid",
  "amount": 1500.50,
  "currency": "USD",
  "source": "stripe",
  "description": "OnlyFans subscriber payment"
}
```

**Example:**
```bash
curl -X POST "http://localhost:3001/api/analytics/revenue" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: your-api-key" \
  -d '{
    "project_id": "550e8400-e29b-41d4-a716-446655440000",
    "amount": 8500,
    "currency": "USD",
    "source": "stripe_zeneva",
    "description": "March OnlyFans revenue"
  }'
```

**Response:**
```json
{
  "id": "uuid",
  "project_id": "550e8400-e29b-41d4-a716-446655440000",
  "amount": 8500,
  "currency": "USD",
  "source": "stripe_zeneva",
  "description": "March OnlyFans revenue",
  "recorded_at": "2026-03-19T22:20:00Z",
  "created_at": "2026-03-19T22:20:00Z"
}
```

**Use case:** Agents log revenue from any source (Stripe, OnlyFans API, manual), feeds analytics dashboard.

---

### 5. Get Project Analytics

**Endpoint:** `GET /api/analytics/:projectSlug`

**Query Parameters:**
- `days` (optional, default 30) — lookback period

**Example:**
```bash
curl "http://localhost:3001/api/analytics/yamir?days=30" \
  -H "X-API-Key: your-api-key"
```

**Response:**
```json
{
  "project": {
    "id": "uuid",
    "name": "Yamir",
    "slug": "yamir",
    "status": "active"
  },
  "revenue": {
    "total": 2400,
    "count": 8,
    "average": 300
  },
  "trend": [
    {
      "date": "2026-03-19",
      "daily_revenue": 2400
    }
  ],
  "tasks": {
    "total": 8,
    "completed": 2,
    "in_progress": 4,
    "blocked": 2
  }
}
```

**Use case:** Agents check health of a project, spot revenue trends, identify task bottlenecks.

---

### 6. Get All Verticals Summary

**Endpoint:** `GET /api/analytics`

**Example:**
```bash
curl "http://localhost:3001/api/analytics" \
  -H "X-API-Key: your-api-key"
```

**Response:**
```json
[
  {
    "id": "uuid",
    "slug": "zeneva",
    "name": "OnlyFans/Zeneva",
    "status": "active",
    "total_revenue": 8500,
    "task_count": 5,
    "completed_tasks": 2,
    "blocked_tasks": 0
  },
  {
    "id": "uuid",
    "slug": "trading",
    "name": "Trading",
    "status": "active",
    "total_revenue": 12500,
    "task_count": 3,
    "completed_tasks": 1,
    "blocked_tasks": 0
  },
  ...
]
```

**Use case:** Dashboard view for all verticals, KPIs, spot opportunities, compare performance.

---

## Projects API

### 7. List All Projects

**Endpoint:** `GET /api/projects`

**Example:**
```bash
curl "http://localhost:3001/api/projects" \
  -H "X-API-Key: your-api-key"
```

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "Yamir",
    "slug": "yamir",
    "description": "AI music artist",
    "status": "active",
    "created_at": "2026-03-19T22:00:00Z",
    "updated_at": "2026-03-19T22:00:00Z"
  },
  ...
]
```

---

### 8. Create Project

**Endpoint:** `POST /api/projects`

**Body:**
```json
{
  "name": "New Vertical",
  "slug": "new-vertical",
  "description": "Description here",
  "status": "active"
}
```

---

## Agent Workflow Examples

### Example 1: Daily Health Check

Agent wakes up, runs:

```bash
# Get all verticals summary
curl "http://localhost:3001/api/analytics" \
  -H "X-API-Key: agent-key"

# For top earner, get detailed analytics
curl "http://localhost:3001/api/analytics/zeneva" \
  -H "X-API-Key: agent-key"

# Check what's blocking projects
curl "http://localhost:3001/api/mission-control/tasks?status=blocked" \
  -H "X-API-Key: agent-key"
```

Output: Revenue summary + blocked tasks → Send Dave morning brief.

---

### Example 2: Log Daily Revenue

Agent receives revenue data from Stripe webhook:

```bash
curl -X POST "http://localhost:3001/api/analytics/revenue" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: agent-key" \
  -d '{
    "project_id": "zeneva-uuid",
    "amount": 2500,
    "currency": "USD",
    "source": "stripe_onlyfans",
    "description": "Daily OnlyFans revenue sync"
  }'
```

This updates the analytics dashboard instantly.

---

### Example 3: Task Status Update

Agent finishes deploying a feature, marks task done:

```bash
curl -X PATCH "http://localhost:3001/api/mission-control/tasks/task-uuid" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: agent-key" \
  -d '{
    "status": "completed",
    "description": "Deployed to production, live at planetcure.com"
  }'
```

Dashboard updates instantly.

---

### Example 4: Escalate Blocker

Agent discovers blocker, creates task for Dave:

```bash
curl -X POST "http://localhost:3001/api/mission-control/tasks" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: agent-key" \
  -d '{
    "project_id": "planetcure-uuid",
    "title": "Physician recruitment blocked by landing page",
    "description": "Cannot recruit without updated landing page copy + physician testimonials",
    "status": "blocked",
    "owner": "Dave",
    "due_date": "2026-03-22"
  }'
```

This creates a **blocked** task that Dave sees immediately on the dashboard.

---

## Error Responses

All errors return JSON with `error` field:

```json
{
  "error": "Missing required fields: project_id, amount"
}
```

**Common errors:**
- `401` - Missing auth (no API key or invalid token)
- `400` - Bad request (missing fields)
- `404` - Resource not found
- `500` - Server error

---

## Rate Limiting (Future)

Not yet implemented, but coming in Phase 2:
- 1000 requests/minute per API key
- 429 response if exceeded

---

## Pagination (Future)

Coming in Phase 2:
- `?limit=50&offset=0` for large result sets
- Currently returns all results

---

## WebSocket (Real-time Updates)

Coming in Phase 2:
- Subscribe to project updates
- Real-time task status changes
- Revenue event streaming

---

## Troubleshooting

**No auth header error?**
```
Missing authentication
```
→ Add `-H "X-API-Key: your-key"` to request.

**Database error?**
```
Failed to fetch tasks
```
→ Backend needs real PostgreSQL connection. For demo, data comes from frontend.

**Project not found?**
→ Use valid project slug (yamir, zeneva, planetcure, trading, legal, health, realestate).

**CORS error in browser?**
→ Backend CORS configured for `http://localhost:3000`. Update `backend/.env` if different.

---

## Best Practices

1. **Always include API key** in agent requests
2. **Use project slug** (not ID) when possible — more readable
3. **Set due_date** on all tasks for visibility
4. **Log revenue immediately** when received (don't batch)
5. **Update task status** as work progresses
6. **Check blockers first** when planning work

---

## Implementation Checklist

- ✅ API keys work (use X-API-Key header)
- ✅ JWT tokens work (use Authorization header)
- ✅ Task CRUD complete
- ✅ Revenue logging works
- ✅ Analytics queries implemented
- ⬜ Rate limiting (Phase 2)
- ⬜ Pagination (Phase 2)
- ⬜ WebSocket (Phase 2)
- ⬜ Webhook support (Phase 3)

---

**Ready for agent integration!** 🦾

Questions? Check `README.md` for server setup, or open an issue in git.
