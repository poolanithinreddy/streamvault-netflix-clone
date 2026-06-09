import { requireSupabase } from '../config/supabase.js'

export async function requireAuth(req, _res, next) {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')
    if (!token) {
      const error = new Error('Missing bearer token')
      error.status = 401
      throw error
    }
    const supabase = requireSupabase()
    const { data, error } = await supabase.auth.getUser(token)
    if (error || !data.user) {
      const authError = new Error('Invalid or expired token')
      authError.status = 401
      throw authError
    }
    req.user = data.user
    req.accessToken = token
    next()
  } catch (error) {
    next(error)
  }
}
