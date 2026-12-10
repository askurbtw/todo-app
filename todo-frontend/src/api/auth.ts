import { api } from './client.ts'

export type User = {
  id: string
  email: string
  nickname: string
  createdAt: string
  updatedAt: string
}

type AuthResponse = { token: string; user: User }

export const register = (data: { email: string; nickname: string; password: string }) =>
  api<AuthResponse>('/auth/register', { method: 'POST', body: JSON.stringify(data) })

export const login = (data: { email: string; password: string }) =>
  api<AuthResponse>('/auth/login', { method: 'POST', body: JSON.stringify(data) })

export const getMe = () => api<{ user: User }>('/auth/me')