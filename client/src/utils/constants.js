export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'
export const IMAGE_BASE = 'https://image.tmdb.org/t/p'
export const FALLBACK_BACKDROP = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1800&q=80'
export const FALLBACK_POSTER = 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=600&q=80'

export function imageUrl(path, size = 'w780', fallback = FALLBACK_POSTER) {
  return path ? `${IMAGE_BASE}/${size}${path}` : fallback
}

export function mediaTitle(item) {
  return item?.title || item?.name || item?.original_title || item?.original_name || 'Untitled'
}

export function yearOf(item) {
  const date = item?.release_date || item?.first_air_date
  return date ? new Date(date).getFullYear() : 'New'
}

export function trailerKey(videos = []) {
  return videos.find((video) => video.site === 'YouTube' && video.type === 'Trailer')?.key || videos[0]?.key
}
