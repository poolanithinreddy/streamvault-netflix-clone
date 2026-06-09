import { useEffect, useRef } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import { getMovie, getTv } from '../api/movies.js'
import { saveHistory } from '../api/user.js'
import VideoPlayer from '../components/player/VideoPlayer.jsx'
import Spinner from '../components/ui/Spinner.jsx'
import { imageUrl, mediaTitle, trailerKey } from '../utils/constants.js'

export default function Watch() {
  const { mediaType, id } = useParams()
  const progress = useRef({ playedSeconds: 0, loadedSeconds: 0 })
  const detail = useQuery({ queryKey: ['watch', mediaType, id], queryFn: () => mediaType === 'tv' ? getTv(id) : getMovie(id) })
  const save = useMutation({ mutationFn: saveHistory })

  useEffect(() => {
    return () => {
      const item = detail.data
      if (item) {
        save.mutate({
          tmdb_id: Number(id),
          media_type: mediaType,
          title: mediaTitle(item),
          poster_path: item.poster_path,
          progress_seconds: Math.round(progress.current.playedSeconds || 0),
          duration_seconds: Math.round(progress.current.loadedSeconds || 0)
        })
      }
    }
  }, [detail.data, id, mediaType, save])

  if (detail.isLoading) return <Spinner label="Loading player" />
  const item = detail.data
  const key = trailerKey(item.videos?.results || [])
  return <VideoPlayer title={mediaTitle(item)} url={key ? `https://www.youtube.com/watch?v=${key}` : imageUrl(item.backdrop_path)} onProgress={(state) => { progress.current = state }} />
}
