'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, CircleDollarSign, LockKeyhole, Mail } from 'lucide-react'
import { signIn } from '@/lib/api'

export default function LoginPage() {
  const router = useRouter()
  const [identifier, setIdentifier] = useState('admin@admin.com')
  const [password, setPassword] = useState('admin1234')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signIn(identifier, password)
      router.push('/admin/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign in')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="grid min-h-dvh bg-slate-100 lg:grid-cols-[minmax(0,1fr)_520px]">
      <section className="hidden overflow-hidden bg-slate-950 text-white lg:block">
        <div className="flex h-full flex-col justify-between p-10">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white text-slate-950">
              <CircleDollarSign className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Parkealo</p>
              <h1 className="text-xl font-semibold">Admin Console</h1>
            </div>
          </div>

          <div className="max-w-xl">
            <p className="mb-4 inline-flex rounded-md border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-slate-300">
              Operations workspace
            </p>
            <h2 className="text-4xl font-semibold tracking-tight">
              Manage reservations, finance, hosts, and risk from one focused dashboard.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">
              Secure access for Parkealo administrators monitoring daily parking operations and platform performance.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="rounded-lg border border-white/10 bg-white/5 p-4">
              <p className="text-2xl font-semibold">24/7</p>
              <p className="mt-1 text-slate-400">Live monitoring</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-4">
              <p className="text-2xl font-semibold">99.4%</p>
              <p className="mt-1 text-slate-400">System health</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-4">
              <p className="text-2xl font-semibold">12</p>
              <p className="mt-1 text-slate-400">Admin modules</p>
            </div>
          </div>
        </div>
      </section>

      <section className="flex items-center justify-center px-4 py-10 sm:px-6 lg:px-10">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950 text-white">
              <CircleDollarSign className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Parkealo</p>
              <h1 className="text-lg font-semibold text-slate-950">Admin Console</h1>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Secure login</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">Welcome back</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Sign in to continue to the Parkealo admin dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Email address</span>
                <span className="mt-2 flex h-11 items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    value={identifier}
                    onChange={(event) => setIdentifier(event.target.value)}
                    className="h-full min-w-0 flex-1 bg-transparent text-sm text-slate-950 outline-none placeholder:text-slate-400"
                    placeholder="admin@admin.com"
                    required
                  />
                </span>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">Password</span>
                <span className="mt-2 flex h-11 items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3">
                  <LockKeyhole className="h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="h-full min-w-0 flex-1 bg-transparent text-sm text-slate-950 outline-none placeholder:text-slate-400"
                    placeholder="Enter password"
                    required
                  />
                </span>
              </label>

              <div className="flex items-center justify-between gap-4 text-sm">
                <label className="flex items-center gap-2 text-slate-600">
                  <input type="checkbox" className="h-4 w-4 rounded border-slate-300" defaultChecked />
                  Remember me
                </label>
                <button type="button" className="font-medium text-slate-950 hover:text-blue-700">
                  Reset password
                </button>
              </div>

              {error ? (
                <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700">
                  {error}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
              >
                {loading ? 'Signing in...' : 'Login'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}
