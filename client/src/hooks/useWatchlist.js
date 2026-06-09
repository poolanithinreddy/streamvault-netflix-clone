import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { addWatchlist, getWatchlist, removeWatchlist } from '../api/user.js'

export function useWatchlist() {
  const queryClient = useQueryClient()
  const list = useQuery({ queryKey: ['watchlist'], queryFn: getWatchlist })
  const add = useMutation({
    mutationFn: addWatchlist,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['watchlist'] })
  })
  const remove = useMutation({
    mutationFn: ({ tmdbId, mediaType }) => removeWatchlist(tmdbId, mediaType),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['watchlist'] })
  })
  return { ...list, add, remove }
}
