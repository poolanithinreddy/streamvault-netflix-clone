import { Router } from 'express'
import { historyController } from '../controllers/historyController.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()
router.use(requireAuth)
router.get('/', historyController.list)
router.post('/', historyController.upsert)
export default router
