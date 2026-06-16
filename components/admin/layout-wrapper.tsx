'use client'

import { useState } from 'react'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { AdminSidebar } from './sidebar'
import { AdminHeader } from './header'
import { clearSession, getStoredAdmin, getStoredToken } from '@/lib/api'

interface AdminLayoutWrapperProps {
  title: string
  children: React.ReactNode
}

export function AdminLayoutWrapper({ title, children }: AdminLayoutWrapperProps) {
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const admin = getStoredAdmin()
    if (!getStoredToken() || admin?.role !== 'admin') {
      clearSession()
      router.replace('/')
      return
    }
    setReady(true)
  }, [router])

  if (!ready) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-[#F3F6FA] text-sm font-bold text-[#58709A]">
        Checking admin session...
      </main>
    )
  }

  return (
    <div className={`park-admin min-h-dvh text-[#1E2A3A] ${darkMode ? 'bg-slate-950' : 'bg-[#F3F6FA]'}`}>
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="min-w-0 lg:pl-[240px]">
        <AdminHeader
          title={title}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((current) => !current)}
        />

        <main className="min-h-[calc(100dvh-60px)] pt-[60px]">
          <div className="mx-auto max-w-[1500px] space-y-4 px-3 py-4 sm:px-5 lg:px-[22px] lg:py-[22px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
