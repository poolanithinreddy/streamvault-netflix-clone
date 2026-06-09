import { Router } from 'express'
import { upsertRating } from '../controllers/ratingsController.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()
router.use(requireAuth)
router.post('/', upsertRating)
export default router
