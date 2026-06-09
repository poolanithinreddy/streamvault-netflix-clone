import { motion } from 'framer-motion'
import { Info, Play, Plus, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { imageUrl, mediaTitle, yearOf } from '../../utils/constants.js'
import { useWatchlist } from '../../hooks/useWatchlist.js'

export default function MovieCard({ item, mediaType }) {
  const type = mediaType || item.media_type || 'movie'
  const title = mediaTitle(item)
  const { add } = useWatchlist()

  function addToList(event) {
    event.preventDefault()
    add.mutate({
      tmdb_id: item.id,
      media_type: type,
      title,
      poster_path: item.poster_path
    })
  }

  return (
    <motion.div whileHover={{ scale: 1.05, y: -6 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }} className="group relative shrink-0 overflow-hidden rounded-md bg-vault-card shadow-lg">
      <Link to={`/detail/${type}/${item.id}`} className="block">
        <img src={imageUrl(item.poster_path, 'w500')} alt={title} loading="lazy" className="aspect-[2/3] w-full object-cover opacity-95 transition group-hover:opacity-70" />
        <div className="absolute inset-x-0 bottom-0 translate-y-4 bg-gradient-to-t from-black via-black/85 to-transparent p-3 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
          <h3 className="line-clamp-2 text-sm font-bold">{title}</h3>
          <div className="mt-2 flex items-center gap-2 text-xs text-vault-bone">
            <Star className="h-3 w-3 fill-vault-red text-vault-red" />
            <span>{Number(item.vote_average || 0).toFixed(1)}</span>
            <span>{yearOf(item)}</span>
          </div>
          <div className="mt-3 flex gap-2">
            <Link to={`/watch/${type}/${item.id}`} className="rounded-full bg-white p-2 text-black" aria-label={`Play ${title}`}><Play className="h-4 w-4 fill-black" /></Link>
            <button onClick={addToList} className="rounded-full bg-white/15 p-2 text-white hover:bg-white/25" aria-label={`Add ${title}`}><Plus className="h-4 w-4" /></button>
            <span className="rounded-full bg-white/15 p-2 text-white"><Info className="h-4 w-4" /></span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
