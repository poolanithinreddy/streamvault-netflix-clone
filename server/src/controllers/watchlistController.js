import { requireSupabase } from '../config/supabase.js'

export const watchlistController = {
  list: async (req, res, next) => {
    try {
      const { data, error } = await requireSupabase().from('watchlist').select('*').eq('user_id', req.user.id).order('added_at', { ascending: false })
      if (error) throw error
      res.json(data)
    } catch (error) {
      next(error)
    }
  },
  add: async (req, res, next) => {
    try {
      const payload = {
        user_id: req.user.id,
        tmdb_id: req.body.tmdb_id,
        media_type: req.body.media_type,
        title: req.body.title,
        poster_path: req.body.poster_path
      }
      const { data, error } = await requireSupabase().from('watchlist').upsert(payload, { onConflict: 'user_id,tmdb_id,media_type' }).select().single()
      if (error) throw error
      res.status(201).json(data)
    } catch (error) {
      next(error)
    }
  },
  remove: async (req, res, next) => {
    try {
      const { error } = await requireSupabase().from('watchlist').delete().eq('user_id', req.user.id).eq('tmdb_id', req.params.tmdb_id).eq('media_type', req.query.media_type || 'movie')
      if (error) throw error
      res.status(204).send()
    } catch (error) {
      next(error)
    }
  }
}
