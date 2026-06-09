import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { signup } from '../api/auth.js'
import { useAuthStore } from '../store/authStore.js'
import { AuthFrame } from './Login.jsx'

export default function Signup() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)
  const [form, setForm] = useState({ username: '', email: params.get('email') || '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')
    try {
      const data = await signup(form)
      setAuth({ user: data.user, session: data.session, profile: data.profile })
      navigate('/browse')
    } catch (err) {
      setError(err.message || 'Unable to create account')
    } finally {
      setLoading(false)
    }
  }

  return <AuthFrame title="Create account" username submit={submit} form={form} setForm={setForm} error={error} loading={loading} footer={<p>Already have an account? <Link className="font-bold text-white" to="/login">Sign in</Link>.</p>} />
}
