import { api } from './client.js'

export const signup = (payload) => api.post('/api/auth/signup', payload).then((res) => res.data)
export const login = (payload) => api.post('/api/auth/login', payload).then((res) => res.data)
export const logout = () => api.post('/api/auth/logout').then((res) => res.data)
export const me = () => api.get('/api/auth/me').then((res) => res.data)
