import { useQuery } from '@tanstack/react-query'
import HeroCard from '../components/cards/HeroCard.jsx'
import ContentRow from '../components/sliders/ContentRow.jsx'
import { useHomeRows } from '../hooks/useMovies.js'
import { useWatchlist } from '../hooks/useWatchlist.js'
import { getHistory } from '../api/user.js'

export default function Browse() {
  const { trending, popularMovies, topMovies, popularTv, topTv } = useHomeRows()
  const watchlist = useWatchlist()
  const history = useQuery({ queryKey: ['history'], queryFn: getHistory })
  const hero = trending.data?.results?.[0]

  return (
    <div className="min-h-screen bg-vault-bg pb-10">
      <HeroCard item={hero} />
      <ContentRow title="Trending Now" items={trending.data?.results || []} loading={trending.isLoading} />
      <ContentRow title="Popular Movies" mediaType="movie" items={popularMovies.data?.results || []} loading={popularMovies.isLoading} seeAll="/movies" />
      <ContentRow title="Top Rated TV" mediaType="tv" items={topTv.data?.results || []} loading={topTv.isLoading} seeAll="/tv" />
      <ContentRow title="Continue Watching" items={history.data || []} loading={history.isLoading} />
      <ContentRow title="My List" items={watchlist.data || []} loading={watchlist.isLoading} />
      <ContentRow title="Critic Favorites" mediaType="movie" items={topMovies.data?.results || []} loading={topMovies.isLoading} />
      <ContentRow title="TV Everyone Talks About" mediaType="tv" items={popularTv.data?.results || []} loading={popularTv.isLoading} />
    </div>
  )
}
