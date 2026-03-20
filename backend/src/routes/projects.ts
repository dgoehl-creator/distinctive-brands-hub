import { Router, Request, Response } from 'express'
import pool from '../db/client.js'
import { AuthRequest, authMiddleware } from '../middleware/auth.js'

const router = Router()

// GET /api/projects - list all projects
router.get('/projects', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM projects ORDER BY created_at DESC')
    res.json(result.rows)
  } catch (error) {
    console.error('Error fetching projects:', error)
    res.status(500).json({ error: 'Failed to fetch projects' })
  }
})

// POST /api/projects - create project
router.post('/projects', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { name, slug, description, status } = req.body

    if (!name || !slug) {
      return res.status(400).json({ error: 'Missing required fields: name, slug' })
    }

    const result = await pool.query(
      `INSERT INTO projects (name, slug, description, status)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, slug, description, status || 'active']
    )

    res.status(201).json(result.rows[0])
  } catch (error: any) {
    if (error.code === '23505') {
      return res.status(400).json({ error: 'Project slug already exists' })
    }
    console.error('Error creating project:', error)
    res.status(500).json({ error: 'Failed to create project' })
  }
})

export default router
