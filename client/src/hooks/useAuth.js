import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '../utils/supabase.js'
import { useAuthStore } from '../store/authStore.js'
import { getProfile } from '../api/user.js'

export function useAuthBootstrap() {
  const setAuth = useAuthStore((state) => state.setAuth)
  const clearAuth = useAuthStore((state) => state.clearAuth)
  const setHydrated = useAuthStore((state) => state.setHydrated)

  useEffect(() => {
    let mounted = true
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return
      setAuth({ user: data.session?.user || null, session: data.session || null, profile: useAuthStore.getState().profile })
      setHydrated(true)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) setAuth({ user: session.user, session, profile: useAuthStore.getState().profile })
      else clearAuth()
      setHydrated(true)
    })

    return () => {
      mounted = false
      listener.subscription.unsubscribe()
    }
  }, [clearAuth, setAuth, setHydrated])
}

export function useProfile() {
  const session = useAuthStore((state) => state.session)
  const setProfile = useAuthStore((state) => state.setProfile)
  return useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const data = await getProfile()
      setProfile(data)
      return data
    },
    enabled: Boolean(session?.access_token)
  })
}
