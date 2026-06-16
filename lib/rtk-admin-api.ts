import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_BASE_URL, getStoredToken } from './api'

export type HostUser = {
  id: string
  name: string
  firstName?: string
  lastName?: string
  email?: string
  phoneNumber?: string
  vehiclePlate?: string
  role: 'user' | 'host' | 'admin'
  isEmailVerified?: boolean
  isPhoneVerified?: boolean
  createdAt?: string
  hostStats?: {
    businessName?: string
    spaces?: number
    activeSpaces?: number
    revenue?: number
    revenueLabel?: string
    rating?: number
    verification?: string
  }
}

type UsersResponse = {
  success: boolean
  total: number
  users: HostUser[]
}

type UserResponse = {
  success: boolean
  message?: string
  user: HostUser
}

export const adminApi = createApi({
  reducerPath: 'adminApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers) => {
      const token = getStoredToken()
      if (token) headers.set('authorization', `Bearer ${token}`)
      headers.set('content-type', 'application/json')
      return headers
    },
  }),
  tagTypes: ['Hosts'],
  endpoints: (builder) => ({
    getHosts: builder.query<UsersResponse, { search?: string; verification?: string }>({
      query: ({ search = '', verification = '' }) => {
        const params = new URLSearchParams({ role: 'host' })
        if (search) params.set('search', search)
        if (verification) params.set('verification', verification)
        return `/api/admin/users?${params.toString()}`
      },
      providesTags: ['Hosts'],
    }),
    createHost: builder.mutation<UserResponse, Partial<HostUser> & { password?: string }>({
      query: (body) => ({
        url: '/api/admin/users',
        method: 'POST',
        body: {
          ...body,
          role: 'host',
        },
      }),
      invalidatesTags: ['Hosts'],
    }),
    updateHost: builder.mutation<UserResponse, { id: string; body: Partial<HostUser> & { password?: string } }>({
      query: ({ id, body }) => ({
        url: `/api/admin/users/${id}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Hosts'],
    }),
    deleteHost: builder.mutation<UserResponse, string>({
      query: (id) => ({
        url: `/api/admin/users/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Hosts'],
    }),
  }),
})

export const {
  useCreateHostMutation,
  useDeleteHostMutation,
  useGetHostsQuery,
  useUpdateHostMutation,
} = adminApi
