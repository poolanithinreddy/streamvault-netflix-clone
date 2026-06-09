import { requireSupabase } from '../config/supabase.js'

export async function upsertRating(req, res, next) {
  try {
    const { tmdb_id, media_type, rating } = req.body
    const { data, error } = await requireSupabase().from('ratings').upsert({
      user_id: req.user.id,
      tmdb_id,
      media_type,
      rating,
      created_at: new Date().toISOString()
    }, { onConflict: 'user_id,tmdb_id,media_type' }).select().single()
    if (error) throw error
    res.status(201).json(data)
  } catch (error) {
    next(error)
  }
}
