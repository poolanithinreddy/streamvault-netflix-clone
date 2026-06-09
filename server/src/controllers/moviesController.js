import { tmdbService } from '../services/tmdb.js'

export const moviesController = {
  trending: async (_req, res, next) => { try { res.json(await tmdbService.trending()) } catch (error) { next(error) } },
  popular: async (_req, res, next) => { try { res.json(await tmdbService.popularMovies()) } catch (error) { next(error) } },
  topRated: async (_req, res, next) => { try { res.json(await tmdbService.topMovies()) } catch (error) { next(error) } },
  genres: async (_req, res, next) => { try { res.json(await tmdbService.genres()) } catch (error) { next(error) } },
  detail: async (req, res, next) => { try { res.json(await tmdbService.movie(req.params.id)) } catch (error) { next(error) } }
}

export const tvController = {
  popular: async (_req, res, next) => { try { res.json(await tmdbService.popularTv()) } catch (error) { next(error) } },
  topRated: async (_req, res, next) => { try { res.json(await tmdbService.topTv()) } catch (error) { next(error) } },
  detail: async (req, res, next) => { try { res.json(await tmdbService.tv(req.params.id)) } catch (error) { next(error) } }
}

export async function searchController(req, res, next) {
  try {
    if (!req.query.q) return res.json({ page: 1, results: [] })
    res.json(await tmdbService.search(req.query.q))
  } catch (error) {
    next(error)
  }
}
