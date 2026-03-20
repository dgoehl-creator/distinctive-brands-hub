import express, { Request, Response } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import pool from './db/client.js'

// Routes
import tasksRouter from './routes/tasks.js'
import analyticsRouter from './routes/analytics.js'
import projectsRouter from './routes/projects.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}))
app.use(express.json())

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// API Routes
app.use('/api', tasksRouter)
app.use('/api', analyticsRouter)
app.use('/api', projectsRouter)

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' })
})

// Error handler
app.use((err: any, req: Request, res: Response) => {
  console.error('Unhandled error:', err)
  res.status(500).json({ error: 'Internal server error' })
})

// Test database connection
async function testDbConnection() {
  try {
    const result = await pool.query('SELECT NOW()')
    console.log('✅ Database connected:', result.rows[0])
  } catch (error) {
    console.error('❌ Database connection failed:', error)
  }
}

// Start server
const server = app.listen(PORT, async () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
  await testDbConnection()
})

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully')
  server.close(() => {
    pool.end()
    process.exit(0)
  })
})

export default app
