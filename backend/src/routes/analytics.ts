import { Router, Request, Response } from 'express'
import pool from '../db/client.js'
import { AuthRequest, authMiddleware } from '../middleware/auth.js'

const router = Router()

// POST /api/analytics/revenue - log revenue event
router.post('/analytics/revenue', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { project_id, amount, currency, source, description } = req.body

    if (!project_id || !amount) {
      return res.status(400).json({ error: 'Missing required fields: project_id, amount' })
    }

    const result = await pool.query(
      `INSERT INTO revenue_events (project_id, amount, currency, source, description)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [project_id, amount, currency || 'USD', source, description]
    )

    res.status(201).json(result.rows[0])
  } catch (error) {
    console.error('Error logging revenue:', error)
    res.status(500).json({ error: 'Failed to log revenue' })
  }
})

// GET /api/analytics/:project - get project analytics & KPIs
router.get('/analytics/:projectSlug', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { projectSlug } = req.params
    const { days = 30 } = req.query

    // Get project
    const projectResult = await pool.query('SELECT * FROM projects WHERE slug = $1', [projectSlug])
    if (projectResult.rows.length === 0) {
      return res.status(404).json({ error: 'Project not found' })
    }

    const project = projectResult.rows[0]

    // Get revenue for period
    const revenueResult = await pool.query(
      `SELECT SUM(amount) as total, COUNT(*) as count, AVG(amount) as avg_amount
       FROM revenue_events
       WHERE project_id = $1 AND recorded_at >= NOW() - INTERVAL '1 day' * $2`,
      [project.id, days]
    )

    const revenue = revenueResult.rows[0]

    // Get daily revenue trend
    const trendResult = await pool.query(
      `SELECT DATE(recorded_at) as date, SUM(amount) as daily_revenue
       FROM revenue_events
       WHERE project_id = $1 AND recorded_at >= NOW() - INTERVAL '1 day' * $2
       GROUP BY DATE(recorded_at)
       ORDER BY date DESC`,
      [project.id, days]
    )

    // Get task metrics
    const tasksResult = await pool.query(
      `SELECT 
         COUNT(*) as total,
         SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
         SUM(CASE WHEN status = 'in-progress' THEN 1 ELSE 0 END) as in_progress,
         SUM(CASE WHEN status = 'blocked' THEN 1 ELSE 0 END) as blocked
       FROM tasks WHERE project_id = $1`,
      [project.id]
    )

    const tasks = tasksResult.rows[0]

    res.json({
      project,
      revenue: {
        total: parseFloat(revenue.total || 0),
        count: revenue.count,
        average: parseFloat(revenue.avg_amount || 0),
      },
      trend: trendResult.rows,
      tasks,
    })
  } catch (error) {
    console.error('Error fetching analytics:', error)
    res.status(500).json({ error: 'Failed to fetch analytics' })
  }
})

// GET /api/analytics - get all verticals summary
router.get('/analytics', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT 
        p.id,
        p.slug,
        p.name,
        p.status,
        COALESCE(SUM(re.amount), 0) as total_revenue,
        COUNT(DISTINCT t.id) as task_count,
        SUM(CASE WHEN t.status = 'completed' THEN 1 ELSE 0 END) as completed_tasks,
        SUM(CASE WHEN t.status = 'blocked' THEN 1 ELSE 0 END) as blocked_tasks
      FROM projects p
      LEFT JOIN revenue_events re ON p.id = re.project_id AND re.recorded_at >= NOW() - INTERVAL '30 days'
      LEFT JOIN tasks t ON p.id = t.project_id
      GROUP BY p.id, p.slug, p.name, p.status
      ORDER BY total_revenue DESC
    `)

    res.json(result.rows)
  } catch (error) {
    console.error('Error fetching all analytics:', error)
    res.status(500).json({ error: 'Failed to fetch analytics' })
  }
})

export default router
