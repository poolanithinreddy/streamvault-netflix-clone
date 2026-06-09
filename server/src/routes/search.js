import { Router } from 'express'
import { searchController } from '../controllers/moviesController.js'

const router = Router()
router.get('/', searchController)
export default router
