import { requireSupabase } from '../config/supabase.js'

export const profilesController = {
  me: async (req, res, next) => {
    try {
      const { data, error } = await requireSupabase().from('profiles').select('*').eq('id', req.user.id).single()
      if (error) throw error
      res.json(data)
    } catch (error) {
      next(error)
    }
  },
  update: async (req, res, next) => {
    try {
      const { username, avatar_url } = req.body
      const { data, error } = await requireSupabase().from('profiles').update({ username, avatar_url }).eq('id', req.user.id).select().single()
      if (error) throw error
      res.json(data)
    } catch (error) {
      next(error)
    }
  }
}
