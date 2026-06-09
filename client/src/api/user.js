import { api } from './client.js'

export const getWatchlist = () => api.get('/api/watchlist').then((res) => res.data)
export const addWatchlist = (payload) => api.post('/api/watchlist', payload).then((res) => res.data)
export const removeWatchlist = (tmdbId, mediaType) => api.delete(`/api/watchlist/${tmdbId}`, { params: { media_type: mediaType } }).then((res) => res.data)
export const getHistory = () => api.get('/api/history').then((res) => res.data)
export const saveHistory = (payload) => api.post('/api/history', payload).then((res) => res.data)
export const getProfile = () => api.get('/api/profiles/me').then((res) => res.data)
export const updateProfile = (payload) => api.patch('/api/profiles/me', payload).then((res) => res.data)
export const rateTitle = (payload) => api.post('/api/ratings', payload).then((res) => res.data)
