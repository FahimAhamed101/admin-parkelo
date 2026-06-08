'use client'

import { Bell, Menu, Search, Settings } from 'lucide-react'

interface AdminHeaderProps {
  title: string
  onMenuClick?: () => void
  showNotifications?: boolean
}

export function AdminHeader({ title, onMenuClick, showNotifications = true }: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 lg:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
              Parkealo Admin
            </p>
            <h2 className="text-lg font-semibold text-slate-950 sm:text-xl">{title}</h2>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden h-10 w-72 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 shadow-sm lg:flex">
            <Search className="w-4 h-4 text-slate-400" />
            <span className="text-sm text-slate-500">Global search</span>
          </div>

          {showNotifications && (
            <button className="relative rounded-lg border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50">
              <Bell className="w-5 h-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>
          )}
          <button className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
