import { useQuery } from '@tanstack/react-query'
import { getPopularTv, getTopTv } from '../api/movies.js'
import { Catalog } from './Movies.jsx'

export default function TVShows() {
  const popular = useQuery({ queryKey: ['tv', 'popular', 'page'], queryFn: getPopularTv })
  const top = useQuery({ queryKey: ['tv', 'top', 'page'], queryFn: getTopTv })
  const items = [...(popular.data?.results || []), ...(top.data?.results || [])]
  return <Catalog title="TV Shows" items={items} loading={popular.isLoading || top.isLoading} mediaType="tv" />
}
