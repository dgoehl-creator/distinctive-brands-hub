import { Router, Request, Response } from 'express'
import pool from '../db/client.js'
import { AuthRequest, authMiddleware } from '../middleware/auth.js'

const router = Router()

// GET /api/mission-control/tasks - fetch tasks with filters
router.get('/mission-control/tasks', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { project, status, owner } = req.query

    let query = `
      SELECT t.*, p.slug as project_slug
      FROM tasks t
      JOIN projects p ON t.project_id = p.id
      WHERE 1=1
    `
    const params: any[] = []

    if (project) {
      query += ` AND p.slug = $${params.length + 1}`
      params.push(project)
    }

    if (status) {
      query += ` AND t.status = $${params.length + 1}`
      params.push(status)
    }

    if (owner) {
      query += ` AND t.owner = $${params.length + 1}`
      params.push(owner)
    }

    query += ` ORDER BY t.due_date ASC, t.created_at DESC`

    const result = await pool.query(query, params)
    res.json(result.rows)
  } catch (error) {
    console.error('Error fetching tasks:', error)
    res.status(500).json({ error: 'Failed to fetch tasks' })
  }
})

// POST /api/mission-control/tasks - create new task
router.post('/mission-control/tasks', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { project_id, title, description, status, owner, due_date } = req.body

    const result = await pool.query(
      `INSERT INTO tasks (project_id, title, description, status, owner, due_date)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [project_id, title, description, status || 'backlog', owner, due_date]
    )

    res.status(201).json(result.rows[0])
  } catch (error) {
    console.error('Error creating task:', error)
    res.status(500).json({ error: 'Failed to create task' })
  }
})

// PATCH /api/mission-control/tasks/:id - update task
router.patch('/mission-control/tasks/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params
    const { status, owner, due_date, description } = req.body

    const result = await pool.query(
      `UPDATE tasks SET status = COALESCE($1, status), 
                         owner = COALESCE($2, owner),
                         due_date = COALESCE($3, due_date),
                         description = COALESCE($4, description),
                         updated_at = CURRENT_TIMESTAMP
       WHERE id = $5
       RETURNING *`,
      [status, owner, due_date, description, id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error('Error updating task:', error)
    res.status(500).json({ error: 'Failed to update task' })
  }
})

export default router
