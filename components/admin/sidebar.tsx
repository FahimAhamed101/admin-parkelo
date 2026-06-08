'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutGrid,
  Users,
  Home,
  MapPin,
  Calendar,
  DollarSign,
  BarChart3,
  Truck,
  MessageSquare,
  ShieldAlert,
  FileText,
  ShieldCheck,
  CircleDollarSign,
  X,
} from 'lucide-react'
import { ADMIN_MENU_ITEMS } from '@/lib/constants'

interface SidebarProps {
  isOpen?: boolean
  onClose?: () => void
}

const iconMap: Record<string, React.ReactNode> = {
  LayoutGrid: <LayoutGrid className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
  Home: <Home className="w-5 h-5" />,
  MapPin: <MapPin className="w-5 h-5" />,
  Calendar: <Calendar className="w-5 h-5" />,
  DollarSign: <DollarSign className="w-5 h-5" />,
  BarChart3: <BarChart3 className="w-5 h-5" />,
  Truck: <Truck className="w-5 h-5" />,
  MessageSquare: <MessageSquare className="w-5 h-5" />,
  ShieldAlert: <ShieldAlert className="w-5 h-5" />,
  FileText: <FileText className="w-5 h-5" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5" />,
}

export function AdminSidebar({ isOpen = true, onClose }: SidebarProps) {
  const pathname = usePathname()

  return (
    <>
      {isOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={onClose} />}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-dvh w-72 shrink-0 flex-col border-r border-slate-200 bg-white text-slate-900 shadow-2xl transition-transform duration-300 ease-out lg:sticky lg:z-30 lg:translate-x-0 lg:shadow-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="border-b border-slate-200 px-5 py-5">
          <div className="flex items-center justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-white">
                <CircleDollarSign className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Parkealo</p>
                <h1 className="truncate text-lg font-semibold text-slate-950">Admin Console</h1>
              </div>
            </div>
            <button
              onClick={onClose}
              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-950 lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-500">
            Operations, revenue, compliance, and risk monitoring.
          </p>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <div className="space-y-1">
            {ADMIN_MENU_ITEMS.map((item) => {
              const isActive = pathname.startsWith(item.href)
              const Icon = iconMap[item.icon]

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-slate-950 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                  }`}
                >
                  <span className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-700'}>
                    {Icon}
                  </span>
                  <span>{item.label}</span>
                  {isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-400" />}
                </Link>
              )
            })}
          </div>
        </nav>

        <div className="border-t border-slate-200 bg-white p-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">
            <p className="font-medium text-slate-950">Version 1.0</p>
            <p className="mt-1">Copyright 2024 Parkealo</p>
          </div>
        </div>
      </aside>
    </>
  )
}
