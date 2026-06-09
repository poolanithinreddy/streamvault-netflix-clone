import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      session: null,
      profile: null,
      hydrated: false,
      setAuth: ({ user, session, profile }) => set({ user, session, profile }),
      setProfile: (profile) => set({ profile }),
      setHydrated: (hydrated) => set({ hydrated }),
      clearAuth: () => set({ user: null, session: null, profile: null })
    }),
    { name: 'streamvault-auth' }
  )
)
