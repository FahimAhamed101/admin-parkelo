export const API_BASE_URL =
  process.env.NEXT_PUBLIC_PARKEALO_API_BASE_URL || 'http://localhost:5000'

const TOKEN_KEY = 'parkealo_admin_token'
const USER_KEY = 'parkealo_admin_user'

export type AdminUser = {
  id: string
  name?: string
  firstName?: string
  lastName?: string
  email?: string
  phoneNumber?: string
  vehiclePlate?: string
  role: 'user' | 'host' | 'admin'
  createdAt?: string
}

export type AdminDashboard = {
  success: boolean
  admin: AdminUser
  summary: Record<string, number | string>
  breakdowns: Record<string, Record<string, number>>
  recent: {
    users: Record<string, any>[]
    parkings: Record<string, any>[]
    bookings: Record<string, any>[]
    withdrawals: Record<string, any>[]
    supportTickets: Record<string, any>[]
  }
}

export function getStoredToken() {
  if (typeof window === 'undefined') return ''
  return window.localStorage.getItem(TOKEN_KEY) || ''
}

export function getStoredAdmin(): AdminUser | null {
  if (typeof window === 'undefined') return null
  const raw = window.localStorage.getItem(USER_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as AdminUser
  } catch {
    return null
  }
}

export function clearSession() {
  window.localStorage.removeItem(TOKEN_KEY)
  window.localStorage.removeItem(USER_KEY)
  document.cookie = `${TOKEN_KEY}=; path=/; max-age=0; SameSite=Lax`
}

export async function signIn(identifier: string, password: string) {
  const response = await apiFetch<{ success: boolean; token: string; user: AdminUser }>(
    '/api/auth/signin',
    {
      method: 'POST',
      body: JSON.stringify({ identifier, password, rememberMe: true }),
    }
  )

  if (response.user?.role !== 'admin') {
    throw new Error('This account is not an admin.')
  }

  window.localStorage.setItem(TOKEN_KEY, response.token)
  window.localStorage.setItem(USER_KEY, JSON.stringify(response.user))
  document.cookie = `${TOKEN_KEY}=${response.token}; path=/; max-age=2592000; SameSite=Lax`
  return response
}

export async function adminFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getStoredToken()
  if (!token) throw new Error('Please log in as an admin first.')

  return apiFetch<T>(path, {
    ...init,
    headers: {
      ...(init.headers || {}),
      Authorization: `Bearer ${token}`,
    },
  })
}

export function fetchDashboard() {
  return adminFetch<AdminDashboard>('/api/admin/dashboard')
}

export function fetchUsers(search = '', role = '') {
  const params = new URLSearchParams()
  if (search) params.set('search', search)
  if (role) params.set('role', role)
  return adminFetch<{ success: boolean; total: number; users: Record<string, any>[] }>(
    `/api/admin/users${params.size ? `?${params}` : ''}`
  )
}

export function updateUser(id: string, payload: Record<string, unknown>) {
  return adminFetch(`/api/admin/users/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export function fetchParkings(search = '', status = '') {
  const params = new URLSearchParams()
  if (search) params.set('search', search)
  if (status) params.set('status', status)
  return adminFetch<{ success: boolean; total: number; parkings: Record<string, any>[] }>(
    `/api/admin/parkings${params.size ? `?${params}` : ''}`
  )
}

export function updateParking(id: string, payload: Record<string, unknown>) {
  return adminFetch(`/api/admin/parkings/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export function fetchBookings(search = '', status = '') {
  const params = new URLSearchParams()
  if (search) params.set('search', search)
  if (status) params.set('status', status)
  return adminFetch<{ success: boolean; total: number; bookings: Record<string, any>[] }>(
    `/api/admin/bookings${params.size ? `?${params}` : ''}`
  )
}

export function updateBooking(id: string, payload: Record<string, unknown>) {
  return adminFetch(`/api/admin/bookings/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export function fetchWithdrawals(status = '') {
  const params = new URLSearchParams()
  if (status) params.set('status', status)
  return adminFetch<{ success: boolean; total: number; withdrawals: Record<string, any>[] }>(
    `/api/admin/withdrawals${params.size ? `?${params}` : ''}`
  )
}

export function updateWithdrawal(id: string, payload: Record<string, unknown>) {
  return adminFetch(`/api/admin/withdrawals/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export function fetchSupport(status = '') {
  const params = new URLSearchParams()
  if (status) params.set('status', status)
  return adminFetch<{ success: boolean; total: number; supportTickets: Record<string, any>[] }>(
    `/api/admin/support${params.size ? `?${params}` : ''}`
  )
}

export function updateSupportTicket(id: string, payload: Record<string, unknown>) {
  return adminFetch(`/api/admin/support/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  })

  const decoded = response.headers.get('content-type')?.includes('application/json')
    ? await response.json()
    : {}

  if (!response.ok) {
    throw new Error(decoded?.message || 'Request failed')
  }

  return decoded as T
}
