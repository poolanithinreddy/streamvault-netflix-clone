import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { login as loginApi } from '../api/auth.js'
import Button from '../components/ui/Button.jsx'
import { useAuthStore } from '../store/authStore.js'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const setAuth = useAuthStore((state) => state.setAuth)
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')
    try {
      const data = await loginApi(form)
      setAuth({ user: data.user, session: data.session, profile: data.profile })
      navigate(location.state?.from?.pathname || '/browse')
    } catch (err) {
      setError(err.message || 'Unable to sign in')
    } finally {
      setLoading(false)
    }
  }

  return <AuthFrame title="Sign in" submit={submit} form={form} setForm={setForm} error={error} loading={loading} footer={<p>New to StreamVault? <Link className="font-bold text-white" to="/signup">Sign up now</Link>.</p>} />
}

export function AuthFrame({ title, submit, form, setForm, error, loading, footer, username }) {
  return (
    <div className="min-h-screen bg-[linear-gradient(rgba(0,0,0,.72),rgba(0,0,0,.82)),url('https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1800&q=80')] bg-cover px-5 py-8">
      <Link to="/" className="font-display text-4xl text-vault-red">StreamVault</Link>
      <form onSubmit={submit} className="mx-auto mt-16 max-w-md rounded-md bg-black/80 p-8">
        <h1 className="font-display text-5xl">{title}</h1>
        {username && <input className="mt-6 w-full rounded-md bg-vault-card px-4 py-4 outline-none ring-vault-red focus:ring-2" placeholder="Username" value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} />}
        <input className="mt-6 w-full rounded-md bg-vault-card px-4 py-4 outline-none ring-vault-red focus:ring-2" type="email" placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
        <input className="mt-4 w-full rounded-md bg-vault-card px-4 py-4 outline-none ring-vault-red focus:ring-2" type="password" placeholder="Password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
        {error && <p className="mt-4 rounded-md bg-red-950 p-3 text-sm text-red-100">{error}</p>}
        <Button loading={loading} className="mt-8 w-full">{title}</Button>
        <div className="mt-8 text-vault-muted">{footer}</div>
      </form>
    </div>
  )
}
