import { Router } from 'express'
import { moviesController } from '../controllers/moviesController.js'

const router = Router()
router.get('/trending', moviesController.trending)
router.get('/popular', moviesController.popular)
router.get('/top-rated', moviesController.topRated)
router.get('/genres', moviesController.genres)
router.get('/:id', moviesController.detail)
export default router
