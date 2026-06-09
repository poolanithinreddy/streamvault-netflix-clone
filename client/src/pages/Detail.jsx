import { Play, Plus, Star, X } from 'lucide-react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ReactPlayer from 'react-player/youtube'
import { getMovie, getTv } from '../api/movies.js'
import { addWatchlist, rateTitle, removeWatchlist } from '../api/user.js'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import ContentRow from '../components/sliders/ContentRow.jsx'
import Spinner from '../components/ui/Spinner.jsx'
import { imageUrl, mediaTitle, trailerKey, yearOf } from '../utils/constants.js'

export default function Detail() {
  const { mediaType, id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const detail = useQuery({
    queryKey: ['detail', mediaType, id],
    queryFn: () => mediaType === 'tv' ? getTv(id) : getMovie(id)
  })
  const add = useMutation({
    mutationFn: addWatchlist,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['watchlist'] })
  })
  const remove = useMutation({
    mutationFn: () => removeWatchlist(id, mediaType),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['watchlist'] })
  })
  const rate = useMutation({ mutationFn: rateTitle })

  if (detail.isLoading) return <Spinner label="Loading details" />
  const item = detail.data
  const title = mediaTitle(item)
  const key = trailerKey(item.videos?.results || [])

  return (
    <div className="min-h-screen bg-vault-bg pb-16 pt-20">
      <section className="relative">
        <img src={imageUrl(item.backdrop_path, 'original')} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-t from-vault-bg via-black/75 to-black/30" />
        <button onClick={() => navigate(-1)} className="absolute right-5 top-5 z-20 rounded-full bg-black/70 p-3"><X /></button>
        <div className="relative z-10 mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-[1.1fr_0.9fr] md:px-12">
          <div className="flex flex-col justify-end">
            <h1 className="font-display text-6xl md:text-8xl">{title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-vault-bone">
              <Badge>{yearOf(item)}</Badge>
              <Badge>{Number(item.vote_average || 0).toFixed(1)} rating</Badge>
              {item.runtime && <Badge>{item.runtime} min</Badge>}
              {item.number_of_seasons && <Badge>{item.number_of_seasons} seasons</Badge>}
            </div>
            <p className="mt-5 max-w-2xl text-vault-bone">{item.overview}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to={`/watch/${mediaType}/${id}`}><Button variant="secondary"><Play className="h-5 w-5 fill-black" />Play</Button></Link>
              <Button variant="ghost" onClick={() => add.mutate({ tmdb_id: Number(id), media_type: mediaType, title, poster_path: item.poster_path })}><Plus className="h-5 w-5" />Add to My List</Button>
              <Button variant="danger" onClick={() => remove.mutate()}>Remove</Button>
            </div>
            <div className="mt-6 flex gap-2">
              {[1, 2, 3, 4, 5].map((value) => <button key={value} onClick={() => rate.mutate({ tmdb_id: Number(id), media_type: mediaType, rating: value })} className="rounded-full bg-white/10 p-2 hover:bg-vault-red"><Star className="h-5 w-5" /></button>)}
            </div>
          </div>
          <div className="overflow-hidden rounded-md bg-black shadow-bloom">
            {key ? <ReactPlayer url={`https://www.youtube.com/watch?v=${key}`} playing muted loop width="100%" height="360px" /> : <img src={imageUrl(item.poster_path, 'w780')} alt={title} className="h-[360px] w-full object-cover" />}
          </div>
        </div>
      </section>
      <section className="px-5 py-6 md:px-12">
        <h2 className="mb-3 text-xl font-bold">Cast</h2>
        <div className="scrollbar-hide flex gap-3 overflow-x-auto">
          {(item.credits?.cast || []).slice(0, 14).map((person) => (
            <div className="w-32 shrink-0 rounded-md bg-vault-surface p-2" key={person.id}>
              <img src={imageUrl(person.profile_path, 'w185')} alt={person.name} className="aspect-[2/3] rounded object-cover" />
              <p className="mt-2 text-sm font-bold">{person.name}</p>
              <p className="text-xs text-vault-muted">{person.character}</p>
            </div>
          ))}
        </div>
      </section>
      <ContentRow title="More Like This" items={item.recommendations?.results || []} mediaType={mediaType} />
    </div>
  )
}
