import { Bell, Menu, Search, User, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useUiStore } from '../../store/uiStore.js'

const links = [
  ['Home', '/browse'],
  ['Movies', '/movies'],
  ['TV Shows', '/tv'],
  ['My List', '/my-list']
]

export default function Navbar() {
  const navigate = useNavigate()
  const [solid, setSolid] = useState(false)
  const [query, setQuery] = useState('')
  const mobileOpen = useUiStore((state) => state.mobileMenuOpen)
  const toggleMobileMenu = useUiStore((state) => state.toggleMobileMenu)
  const closeMobileMenu = useUiStore((state) => state.closeMobileMenu)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function submit(event) {
    event.preventDefault()
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      className={`fixed inset-x-0 top-0 z-50 transition ${solid ? 'bg-black/95 shadow-lg' : 'bg-gradient-to-b from-black/80 to-transparent'}`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center gap-5 px-4 md:px-8">
        <Link to="/browse" className="font-display text-4xl text-vault-red">StreamVault</Link>
        <div className="hidden items-center gap-5 text-sm font-bold text-vault-bone md:flex">
          {links.map(([label, href]) => <NavLink className={({ isActive }) => isActive ? 'text-white' : 'text-vault-muted hover:text-white'} to={href} key={href}>{label}</NavLink>)}
        </div>
        <form onSubmit={submit} className="ml-auto hidden items-center gap-2 rounded-md border border-white/10 bg-black/40 px-3 py-2 md:flex">
          <Search className="h-4 w-4 text-vault-muted" />
          <input className="w-36 bg-transparent text-sm outline-none placeholder:text-vault-muted focus:w-56" placeholder="Titles, people" value={query} onChange={(event) => setQuery(event.target.value)} />
        </form>
        <button className="rounded-md p-2 hover:bg-white/10" aria-label="Notifications"><Bell className="h-5 w-5" /></button>
        <Link to="/profile" className="rounded-md bg-white/10 p-2 hover:bg-white/20" aria-label="Profile"><User className="h-5 w-5" /></Link>
        <button className="rounded-md p-2 hover:bg-white/10 md:hidden" onClick={toggleMobileMenu} aria-label="Menu">{mobileOpen ? <X /> : <Menu />}</button>
      </nav>
      {mobileOpen && (
        <div className="border-t border-white/10 bg-black px-4 pb-4 md:hidden">
          {links.map(([label, href]) => <NavLink onClick={closeMobileMenu} className="block py-3 font-bold text-vault-bone" to={href} key={href}>{label}</NavLink>)}
        </div>
      )}
    </motion.header>
  )
}
