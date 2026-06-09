import { useQuery } from '@tanstack/react-query'
import { getPopularMovies, getPopularTv, getTopMovies, getTopTv, getTrending } from '../api/movies.js'

export function useHomeRows() {
  const trending = useQuery({ queryKey: ['trending'], queryFn: getTrending })
  const popularMovies = useQuery({ queryKey: ['movies', 'popular'], queryFn: getPopularMovies })
  const topMovies = useQuery({ queryKey: ['movies', 'top'], queryFn: getTopMovies })
  const popularTv = useQuery({ queryKey: ['tv', 'popular'], queryFn: getPopularTv })
  const topTv = useQuery({ queryKey: ['tv', 'top'], queryFn: getTopTv })
  return { trending, popularMovies, topMovies, popularTv, topTv }
}
