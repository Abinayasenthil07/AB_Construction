import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import { rateLimit } from 'express-rate-limit'
import contactRoutes from './routes/contactRoutes.js'
import quoteRoutes from './routes/quoteRoutes.js'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'

const app = express()

const configuredOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((value) => value.trim().replace(/\/$/, ''))
  .filter(Boolean)

const allowedOrigins = new Set([
  'http://localhost:5173',
  'https://abconstruction-v7td.vercel.app',
  ...configuredOrigins,
])

function isAllowedOrigin(origin) {
  const normalized = origin.replace(/\/$/, '')
  if (allowedOrigins.has(normalized)) return true

  try {
    const { protocol, hostname } = new URL(normalized)
    return (
      protocol === 'https:' &&
      /^abconstruction-v7td-[a-z0-9-]+\.vercel\.app$/.test(hostname)
    )
  } catch {
    return false
  }
}

app.use(helmet())
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || isAllowedOrigin(origin)) {
        return callback(null, true)
      }
      return callback(new Error('Not allowed by CORS'))
    },
    credentials: true,
  }),
)
app.use(cookieParser())
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true, limit: '1mb' }))

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests. Please try again later.' },
})

app.use('/api', apiLimiter)
app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Backend is running.' })
})
app.use('/api/contact', contactRoutes)
app.use('/api/quote', quoteRoutes)

app.use(notFoundHandler)
app.use(errorHandler)

export default app
