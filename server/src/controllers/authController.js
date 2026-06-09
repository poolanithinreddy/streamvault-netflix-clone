import { requireSupabase } from '../config/supabase.js'

async function profileFor(userId) {
  const supabase = requireSupabase()
  const { data } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle()
  return data
}

export const authController = {
  signup: async (req, res, next) => {
    try {
      const supabase = requireSupabase()
      const { email, password, username } = req.body
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { username } } })
      if (error) throw error
      if (data.user && username) {
        await supabase.from('profiles').upsert({ id: data.user.id, username, plan: 'free' })
      }
      res.status(201).json({ user: data.user, session: data.session, profile: data.user ? await profileFor(data.user.id) : null })
    } catch (error) {
      next(error)
    }
  },
  login: async (req, res, next) => {
    try {
      const supabase = requireSupabase()
      const { email, password } = req.body
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      res.json({ user: data.user, session: data.session, profile: await profileFor(data.user.id) })
    } catch (error) {
      next(error)
    }
  },
  logout: async (_req, res) => res.json({ ok: true }),
  me: async (req, res, next) => {
    try {
      res.json({ user: req.user, profile: await profileFor(req.user.id) })
    } catch (error) {
      next(error)
    }
  }
}
