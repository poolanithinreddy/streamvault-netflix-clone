import { Router } from 'express'
import { watchlistController } from '../controllers/watchlistController.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()
router.use(requireAuth)
router.get('/', watchlistController.list)
router.post('/', watchlistController.add)
router.delete('/:tmdb_id', watchlistController.remove)
export default router
