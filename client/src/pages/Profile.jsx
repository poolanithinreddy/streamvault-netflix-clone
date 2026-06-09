import { LogOut } from 'lucide-react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../utils/supabase.js'
import { getHistory, updateProfile } from '../api/user.js'
import Button from '../components/ui/Button.jsx'
import Spinner from '../components/ui/Spinner.jsx'
import { useAuthStore } from '../store/authStore.js'
import { imageUrl } from '../utils/constants.js'
import { useProfile } from '../hooks/useAuth.js'

const avatars = [
  'https://api.dicebear.com/8.x/shapes/svg?seed=stream',
  'https://api.dicebear.com/8.x/shapes/svg?seed=vault',
  'https://api.dicebear.com/8.x/shapes/svg?seed=cinema'
]

export default function Profile() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const clearAuth = useAuthStore((state) => state.clearAuth)
  const profile = useProfile()
  const history = useQuery({ queryKey: ['history'], queryFn: getHistory })
  const [form, setForm] = useState({ username: '', avatar_url: '' })

  const update = useMutation({
    mutationFn: () => updateProfile({ username: form.username || profile.data?.username, avatar_url: form.avatar_url || profile.data?.avatar_url }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['profile'] })
  })

  async function signOut() {
    await supabase.auth.signOut()
    clearAuth()
    navigate('/')
  }

  if (profile.isLoading) return <Spinner label="Loading profile" />
  const data = profile.data || {}

  return (
    <div className="min-h-screen bg-vault-bg px-4 pb-16 pt-28 md:px-12">
      <h1 className="font-display text-6xl md:text-8xl">Profile</h1>
      <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
        <section className="rounded-md bg-vault-surface p-6">
          <img src={form.avatar_url || data.avatar_url || avatars[0]} alt="" className="h-28 w-28 rounded-md bg-white object-cover" />
          <div className="mt-4 flex gap-2">
            {avatars.map((avatar) => <button key={avatar} onClick={() => setForm({ ...form, avatar_url: avatar })}><img className="h-12 w-12 rounded bg-white" src={avatar} alt="" /></button>)}
          </div>
          <input className="mt-5 w-full rounded-md bg-vault-card px-4 py-3 outline-none ring-vault-red focus:ring-2" placeholder={data.username || 'Username'} value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} />
          <p className="mt-3 text-sm text-vault-muted">Plan: <span className="font-bold capitalize text-white">{data.plan || 'free'}</span></p>
          <Button loading={update.isPending} onClick={() => update.mutate()} className="mt-5 w-full">Save Profile</Button>
          <Button variant="ghost" onClick={signOut} className="mt-3 w-full"><LogOut className="h-5 w-5" />Sign Out</Button>
        </section>
        <section className="rounded-md bg-vault-surface p-6">
          <h2 className="text-2xl font-bold">Watch History</h2>
          <div className="mt-4 space-y-4">
            {(history.data || []).map((item) => (
              <div className="flex gap-4" key={item.id}>
                <img src={imageUrl(item.poster_path, 'w185')} alt="" className="h-24 w-16 rounded object-cover" />
                <div className="flex-1">
                  <p className="font-bold">{item.title}</p>
                  <p className="text-sm text-vault-muted">{item.media_type}</p>
                  <div className="mt-3 h-2 overflow-hidden rounded bg-white/10">
                    <div className="h-full bg-vault-red" style={{ width: `${Math.min(100, ((item.progress_seconds || 0) / Math.max(item.duration_seconds || 1, 1)) * 100)}%` }} />
                  </div>
                </div>
              </div>
            ))}
            {!history.data?.length && <p className="text-vault-muted">Titles you start watching will appear here.</p>}
          </div>
        </section>
      </div>
    </div>
  )
}
