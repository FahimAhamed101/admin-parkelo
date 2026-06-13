'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Bell, Globe2, LogOut, Menu, Moon, Search, Settings, Sun, UserCircle } from 'lucide-react'

interface AdminHeaderProps {
  title: string
  onMenuClick?: () => void
  showNotifications?: boolean
  darkMode?: boolean
  onToggleDark?: () => void
}

const searchRoutes = [
  { keywords: ['dashboard', 'home'], href: '/admin/dashboard' },
  { keywords: ['alert', 'alerts'], href: '/admin/alerts' },
  { keywords: ['driver', 'drivers', 'users'], href: '/admin/users' },
  { keywords: ['host', 'hosts'], href: '/admin/hosts' },
  { keywords: ['space', 'spaces'], href: '/admin/spaces' },
  { keywords: ['reservation', 'reservations', 'booking'], href: '/admin/reservations' },
  { keywords: ['history'], href: '/admin/history' },
  { keywords: ['overtime'], href: '/admin/overtime' },
  { keywords: ['finance', 'revenue'], href: '/admin/finances' },
  { keywords: ['payout', 'payouts'], href: '/admin/payouts' },
  { keywords: ['tax', 'itbis'], href: '/admin/tax' },
  { keywords: ['analytics', 'data'], href: '/admin/analytics' },
  { keywords: ['support', 'ticket', 'tickets'], href: '/admin/support' },
  { keywords: ['legal', 'dispute', 'disputes'], href: '/admin/legal' },
  { keywords: ['tech', 'technology', 'issues'], href: '/admin/technology' },
  { keywords: ['settings', 'config', 'configuration'], href: '/admin/config' },
]

export function AdminHeader({
  title,
  onMenuClick,
  showNotifications = true,
  darkMode = false,
  onToggleDark,
}: AdminHeaderProps) {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [language, setLanguage] = useState('EN')
  const [settingsOpen, setSettingsOpen] = useState(false)

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const term = searchTerm.trim().toLowerCase()
    if (!term) return

    const match = searchRoutes.find((route) => route.keywords.some((keyword) => keyword.includes(term) || term.includes(keyword)))
    router.push(match?.href ?? '/admin/dashboard')
    setSearchTerm('')
  }

  const handleLogout = () => {
    setSettingsOpen(false)
    router.push('/')
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b shadow-[0_2px_8px_rgba(26,86,196,0.07)] lg:left-[240px] ${
        darkMode ? 'border-slate-800 bg-slate-950' : 'border-[#E2E8F0] bg-white'
      }`}
    >
      <div className="flex h-[60px] items-center justify-between gap-3 px-3 sm:px-[18px]">
        <div className="flex min-w-0 items-center gap-3">
          <button
            onClick={onMenuClick}
            className={`inline-flex h-[34px] w-[34px] items-center justify-center rounded-[7px] border transition lg:hidden ${
              darkMode
                ? 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
                : 'border-[#E2E8F0] bg-white text-[#6B7A99] hover:border-[#C5D8F8] hover:bg-[#E8F0FB] hover:text-[#1A56C4]'
            }`}
            aria-label="Open menu"
          >
            <Menu className="h-[18px] w-[18px]" />
          </button>

          <div className="min-w-0">
            <p className={`hidden text-[12px] font-medium sm:block ${darkMode ? 'text-slate-400' : 'text-[#6B7A99]'}`}>
              Operations console / {title}
            </p>
            <h2 className={`truncate text-[15px] font-extrabold tracking-[-0.02em] sm:text-[16px] ${darkMode ? 'text-white' : 'text-[#1E2A3A]'}`}>
              {title}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <form
            onSubmit={handleSearch}
            className={`hidden h-[34px] w-[320px] items-center gap-2 rounded-[9px] border px-3 lg:flex ${
              darkMode ? 'border-slate-800 bg-slate-900' : 'border-[#E2E8F0] bg-[#F3F6FA]'
            }`}
          >
            <Search className={`h-4 w-4 ${darkMode ? 'text-slate-400' : 'text-[#6B7A99]'}`} />
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className={`min-w-0 flex-1 bg-transparent text-[12px] font-medium outline-none ${
                darkMode ? 'text-white placeholder:text-slate-400' : 'text-[#1E2A3A] placeholder:text-[#6B7A99]'
              }`}
              placeholder="Search panel..."
            />
            <kbd
              className={`ml-auto rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                darkMode ? 'border-slate-700 bg-slate-950 text-slate-400' : 'border-[#E2E8F0] bg-white text-[#6B7A99]'
              }`}
            >
              Ctrl K
            </kbd>
          </form>

          <button
            onClick={() => setLanguage((current) => (current === 'EN' ? 'ES' : 'EN'))}
            className={`hidden h-[30px] items-center gap-1 rounded-[7px] border px-3 text-[12px] font-semibold transition sm:inline-flex ${
              darkMode
                ? 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
                : 'border-[#E2E8F0] bg-white text-[#6B7A99] hover:border-[#C5D8F8] hover:bg-[#E8F0FB] hover:text-[#1A56C4]'
            }`}
          >
            <Globe2 className="h-3.5 w-3.5" />
            {language}
          </button>
          <button
            onClick={onToggleDark}
            className={`hidden h-[30px] items-center gap-1 rounded-[7px] border px-3 text-[12px] font-semibold transition sm:inline-flex ${
              darkMode
                ? 'border-slate-700 bg-slate-800 text-white hover:bg-slate-700'
                : 'border-[#E2E8F0] bg-white text-[#6B7A99] hover:border-[#C5D8F8] hover:bg-[#E8F0FB] hover:text-[#1A56C4]'
            }`}
          >
            {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            {darkMode ? 'Light' : 'Dark'}
          </button>
          {showNotifications && (
            <button
              onClick={() => router.push('/admin/alerts')}
              className="relative flex h-[30px] w-[30px] items-center justify-center rounded-[7px] border border-red-200 bg-[#FEE8E8] text-[#E83030] transition hover:opacity-85"
              aria-label="Open alerts"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full border border-white bg-[#E83030]" />
            </button>
          )}
          <div className="relative">
            <button
              onClick={() => setSettingsOpen((current) => !current)}
              className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-gradient-to-br from-[#1A56C4] to-[#1240A0] text-white"
              aria-label="Open account menu"
              aria-expanded={settingsOpen}
            >
              <Settings className="h-4 w-4" />
            </button>
            {settingsOpen && (
              <div
                className={`absolute right-0 top-[38px] w-[190px] overflow-hidden rounded-[8px] border py-1 shadow-xl ${
                  darkMode ? 'border-slate-800 bg-slate-950' : 'border-[#E2E8F0] bg-white'
                }`}
              >
                <button
                  onClick={() => {
                    setSettingsOpen(false)
                    router.push('/admin/config')
                  }}
                  className={`flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-semibold transition ${
                    darkMode ? 'text-slate-200 hover:bg-slate-800' : 'text-[#1E2A3A] hover:bg-[#E8F0FB]'
                  }`}
                >
                  <UserCircle className="h-4 w-4" />
                  Account Settings
                </button>
                <button
                  onClick={handleLogout}
                  className={`flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-semibold transition ${
                    darkMode ? 'text-red-300 hover:bg-slate-800' : 'text-[#E83030] hover:bg-[#FEE8E8]'
                  }`}
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
