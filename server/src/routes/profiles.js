import { Router } from 'express'
import { profilesController } from '../controllers/profilesController.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()
router.use(requireAuth)
router.get('/me', profilesController.me)
router.patch('/me', profilesController.update)
export default router
