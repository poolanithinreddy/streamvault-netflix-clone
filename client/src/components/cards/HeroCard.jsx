import { Info, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button.jsx'
import { FALLBACK_BACKDROP, imageUrl, mediaTitle } from '../../utils/constants.js'

export default function HeroCard({ item }) {
  if (!item) return <div className="h-[78vh] animate-pulse bg-white/10" />
  const type = item.media_type || 'movie'
  const title = mediaTitle(item)

  return (
    <section className="relative min-h-[78vh] overflow-hidden">
      <img src={imageUrl(item.backdrop_path, 'original', FALLBACK_BACKDROP)} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/65 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-vault-bg to-transparent" />
      <div className="relative z-10 flex min-h-[78vh] max-w-3xl flex-col justify-end px-6 pb-24 pt-32 md:px-12">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-vault-red">#1 in the vault today</p>
        <h1 className="mt-3 font-display text-6xl leading-none text-white md:text-8xl">{title}</h1>
        <p className="mt-5 line-clamp-2 max-w-2xl text-base text-vault-bone md:text-lg">{item.overview}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button as={Link} className="bg-white text-black hover:bg-vault-bone">
            <Link to={`/watch/${type}/${item.id}`} className="inline-flex items-center gap-2"><Play className="h-5 w-5 fill-black" />Play</Link>
          </Button>
          <Link to={`/detail/${type}/${item.id}`}><Button variant="ghost"><Info className="h-5 w-5" />More Info</Button></Link>
        </div>
      </div>
    </section>
  )
}
