const API_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:3000/api'
const TOKEN_KEY = 'token'

export const tokenStorage = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
}

export class ApiError extends Error {
  status: number
  fieldErrors?: Record<string, string[]>

  constructor(message: string, status: number, fieldErrors?: Record<string, string[]>) {
    super(message)
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = tokenStorage.get()

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  })

  const data = res.status === 204 ? null : await res.json().catch(() => null)

  if (!res.ok) {
    // токен був надісланий, але сервер його відхилив — він уже марний
    if (res.status === 401 && token) tokenStorage.clear()
    throw new ApiError(data?.message ?? 'Request failed', res.status, data?.errors)
  }

  return data as T
}

export function getErrorMessage(err: unknown): string {
  if (err instanceof ApiError) {
    if (err.fieldErrors) {
      const details = Object.entries(err.fieldErrors)
        .map(([field, msgs]) => `${field}: ${msgs.join(', ')}`)
        .join('; ')
      if (details) return details
    }
    return err.message
  }
  if (err instanceof TypeError) return 'Cannot reach the server'
  return 'Something went wrong'
}