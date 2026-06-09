import { ChevronDown, Mail, MonitorPlay, Sparkles, Tv, Users } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'

const faqs = [
  ['What is StreamVault?', 'A production-style portfolio clone that demonstrates streaming UI, auth, protected REST APIs, Supabase data, and TMDB content.'],
  ['Can I watch real movies?', 'The player uses trailers and public video embeds as stand-ins for licensed content.'],
  ['Does it support profiles and lists?', 'Yes. Supabase stores profile data, watchlists, watch history, and ratings with RLS policies.'],
  ['Is this responsive?', 'The layout adapts for mobile, tablet, and desktop with touch-friendly rows and grids.']
]

export default function Landing() {
  const [email, setEmail] = useState('')
  const [open, setOpen] = useState(0)
  const navigate = useNavigate()

  function submit(event) {
    event.preventDefault()
    navigate(`/signup?email=${encodeURIComponent(email)}`)
  }

  return (
    <div className="bg-vault-bg text-white">
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-6 md:px-12">
        <Link to="/" className="font-display text-4xl text-vault-red">StreamVault</Link>
        <Link to="/login"><Button className="min-h-0 px-4 py-2">Sign In</Button></Link>
      </header>
      <section className="relative min-h-screen overflow-hidden">
        <video className="absolute inset-0 h-full w-full object-cover opacity-45" autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1800&q=80">
          <source src="https://cdn.coverr.co/videos/coverr-watching-movie-7054/1080p.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-vault-bg via-black/65 to-black/80" />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-5 pt-28 text-center">
          <h1 className="font-display text-6xl leading-none md:text-8xl">Unlimited movies, TV shows, and more</h1>
          <p className="mt-5 max-w-2xl text-lg text-vault-bone md:text-2xl">A cinematic full-stack showcase with real metadata, saved lists, profiles, and a polished player experience.</p>
          <form onSubmit={submit} className="mt-8 flex w-full max-w-2xl flex-col gap-3 sm:flex-row">
            <label className="flex min-h-14 flex-1 items-center gap-3 rounded-md border border-white/30 bg-black/50 px-4">
              <Mail className="h-5 w-5 text-vault-muted" />
              <input type="email" required placeholder="Email address" value={email} onChange={(event) => setEmail(event.target.value)} className="w-full bg-transparent outline-none placeholder:text-vault-muted" />
            </label>
            <Button className="min-h-14 px-8 text-lg">Get Started</Button>
          </form>
        </div>
      </section>
      <section className="divide-y divide-white/10 border-y border-white/10">
        {[
          [MonitorPlay, 'Enjoy on every screen', 'Rows, grids, modals, and the player stay crisp from phone to desktop.'],
          [Sparkles, 'TMDB-powered discovery', 'Trending, popular, top-rated, trailers, credits, and search data flow through Express.'],
          [Users, 'Personal vaults', 'Supabase Auth, watchlists, history, ratings, and profile data are scoped per user.'],
          [Tv, 'Portfolio-grade UI', 'Framer Motion, dense controls, skeleton states, and resilient loading patterns are included.']
        ].map(([Icon, title, copy]) => (
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-14 md:grid-cols-[1fr_120px] md:items-center md:px-12" key={title}>
            <div>
              <h2 className="font-display text-5xl">{title}</h2>
              <p className="mt-2 max-w-2xl text-lg text-vault-muted">{copy}</p>
            </div>
            <Icon className="h-20 w-20 text-vault-red" />
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-4xl px-5 py-16 md:px-12">
        <h2 className="mb-6 text-center font-display text-5xl">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faqs.map(([question, answer], index) => (
            <button key={question} onClick={() => setOpen(open === index ? -1 : index)} className="w-full rounded-md bg-vault-surface p-5 text-left">
              <span className="flex items-center justify-between text-lg font-bold">{question}<ChevronDown className={`transition ${open === index ? 'rotate-180' : ''}`} /></span>
              {open === index && <p className="mt-4 text-vault-muted">{answer}</p>}
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
