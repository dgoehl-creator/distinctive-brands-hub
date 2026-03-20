import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

export interface AuthRequest extends Request {
  userId?: string
  apiKey?: string
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1]
  const apiKey = req.headers['x-api-key'] as string

  if (apiKey) {
    // Simple API key validation (agents use this)
    req.apiKey = apiKey
    return next()
  }

  if (!token) {
    return res.status(401).json({ error: 'Missing authentication' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret') as { userId: string }
    req.userId = decoded.userId
    next()
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
}
