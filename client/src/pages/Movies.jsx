import { useQuery } from '@tanstack/react-query'
import MovieCard from '../components/cards/MovieCard.jsx'
import { RowSkeleton } from '../components/ui/Skeleton.jsx'
import { getPopularMovies, getTopMovies } from '../api/movies.js'

export default function Movies() {
  const popular = useQuery({ queryKey: ['movies', 'popular', 'page'], queryFn: getPopularMovies })
  const top = useQuery({ queryKey: ['movies', 'top', 'page'], queryFn: getTopMovies })
  const items = [...(popular.data?.results || []), ...(top.data?.results || [])]
  return <Catalog title="Movies" items={items} loading={popular.isLoading || top.isLoading} mediaType="movie" />
}

export function Catalog({ title, items, loading, mediaType }) {
  return (
    <div className="min-h-screen bg-vault-bg px-4 pb-16 pt-28 md:px-12">
      <h1 className="font-display text-6xl md:text-8xl">{title}</h1>
      {loading ? <RowSkeleton count={12} /> : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {items.map((item) => <MovieCard item={item} mediaType={mediaType || item.media_type} key={`${mediaType || item.media_type}-${item.id}`} />)}
        </div>
      )}
    </div>
  )
}
