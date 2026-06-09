import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'
import authRoutes from './routes/auth.js'
import historyRoutes from './routes/history.js'
import movieRoutes from './routes/movies.js'
import profileRoutes from './routes/profiles.js'
import ratingRoutes from './routes/ratings.js'
import searchRoutes from './routes/search.js'
import tvRoutes from './routes/tv.js'
import watchlistRoutes from './routes/watchlist.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'

const app = express()

app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }))
app.use(express.json({ limit: '1mb' }))
app.use(morgan('dev'))

app.get('/health', (_req, res) => res.json({ ok: true, service: 'streamvault-api' }))
app.use('/api/auth', authRoutes)
app.use('/api/movies', movieRoutes)
app.use('/api/tv', tvRoutes)
app.use('/api/search', searchRoutes)
app.use('/api/watchlist', watchlistRoutes)
app.use('/api/history', historyRoutes)
app.use('/api/profiles', profileRoutes)
app.use('/api/ratings', ratingRoutes)

app.use(notFound)
app.use(errorHandler)

export default app
