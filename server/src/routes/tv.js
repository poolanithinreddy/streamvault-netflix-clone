import { Router } from 'express'
import { tvController } from '../controllers/moviesController.js'

const router = Router()
router.get('/popular', tvController.popular)
router.get('/top-rated', tvController.topRated)
router.get('/:id', tvController.detail)
export default router
