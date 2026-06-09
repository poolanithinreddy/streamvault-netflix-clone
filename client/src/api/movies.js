import { api } from './client.js'

export const getTrending = () => api.get('/api/movies/trending').then((res) => res.data)
export const getPopularMovies = () => api.get('/api/movies/popular').then((res) => res.data)
export const getTopMovies = () => api.get('/api/movies/top-rated').then((res) => res.data)
export const getGenres = () => api.get('/api/movies/genres').then((res) => res.data)
export const getMovie = (id) => api.get(`/api/movies/${id}`).then((res) => res.data)
export const getPopularTv = () => api.get('/api/tv/popular').then((res) => res.data)
export const getTopTv = () => api.get('/api/tv/top-rated').then((res) => res.data)
export const getTv = (id) => api.get(`/api/tv/${id}`).then((res) => res.data)
export const searchMulti = (q) => api.get('/api/search', { params: { q } }).then((res) => res.data)
