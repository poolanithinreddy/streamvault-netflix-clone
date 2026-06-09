import dotenv from 'dotenv'

dotenv.config()

const baseUrl = process.env.TMDB_BASE_URL || 'https://api.themoviedb.org/3'

async function tmdb(path, params = {}) {
  if (!process.env.TMDB_API_KEY) {
    const error = new Error('TMDB_API_KEY is not configured.')
    error.status = 503
    throw error
  }
  const url = new URL(`${baseUrl}${path}`)
  url.searchParams.set('api_key', process.env.TMDB_API_KEY)
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, value)
  })

  const response = await fetch(url)
  if (!response.ok) {
    const error = new Error(`TMDB request failed: ${response.status}`)
    error.status = response.status
    throw error
  }
  return response.json()
}

export const tmdbService = {
  trending: () => tmdb('/trending/all/week'),
  popularMovies: () => tmdb('/movie/popular'),
  topMovies: () => tmdb('/movie/top_rated'),
  genres: () => tmdb('/genre/movie/list'),
  movie: (id) => tmdb(`/movie/${id}`, { append_to_response: 'videos,credits,recommendations' }),
  popularTv: () => tmdb('/tv/popular'),
  topTv: () => tmdb('/tv/top_rated'),
  tv: (id) => tmdb(`/tv/${id}`, { append_to_response: 'videos,credits,recommendations' }),
  search: (query) => tmdb('/search/multi', { query, include_adult: false })
}
