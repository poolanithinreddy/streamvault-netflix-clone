import { requireSupabase } from '../config/supabase.js'

export const historyController = {
  list: async (req, res, next) => {
    try {
      const { data, error } = await requireSupabase().from('watch_history').select('*').eq('user_id', req.user.id).order('watched_at', { ascending: false })
      if (error) throw error
      res.json(data)
    } catch (error) {
      next(error)
    }
  },
  upsert: async (req, res, next) => {
    try {
      const payload = { ...req.body, user_id: req.user.id, watched_at: new Date().toISOString() }
      const { data, error } = await requireSupabase().from('watch_history').upsert(payload, { onConflict: 'user_id,tmdb_id,media_type' }).select().single()
      if (error) throw error
      res.status(201).json(data)
    } catch (error) {
      next(error)
    }
  }
}
