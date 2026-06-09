import { Trash2 } from 'lucide-react'
import MovieCard from '../components/cards/MovieCard.jsx'
import Button from '../components/ui/Button.jsx'
import Spinner from '../components/ui/Spinner.jsx'
import { useWatchlist } from '../hooks/useWatchlist.js'

export default function MyList() {
  const { data = [], isLoading, remove } = useWatchlist()
  if (isLoading) return <Spinner label="Loading your list" />

  return (
    <div className="min-h-screen bg-vault-bg px-4 pb-16 pt-28 md:px-12">
      <h1 className="font-display text-6xl md:text-8xl">My List</h1>
      {!data.length ? (
        <div className="mt-10 rounded-md border border-white/10 bg-vault-surface p-10 text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-vault-red/15 text-5xl">+</div>
          <h2 className="text-2xl font-bold">Your vault is empty</h2>
          <p className="mx-auto mt-2 max-w-md text-vault-muted">Add movies and shows from any card or detail page to collect them here.</p>
          <Button className="mt-6" onClick={() => window.location.assign('/browse')}>Browse Titles</Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {data.map((item) => (
            <div key={`${item.media_type}-${item.tmdb_id}`} className="relative">
              <MovieCard item={{ ...item, id: item.tmdb_id }} mediaType={item.media_type} />
              <button onClick={() => remove.mutate({ tmdbId: item.tmdb_id, mediaType: item.media_type })} className="absolute right-2 top-2 z-10 rounded-full bg-black/80 p-2 text-white"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
