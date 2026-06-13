'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import {
  BarChart3,
  Bell,
  Calendar,
  Car,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  FileText,
  Home,
  Landmark,
  LayoutGrid,
  Map,
  MapPin,
  MessageSquare,
  Monitor,
  ReceiptText,
  Search,
  ShieldCheck,
  Star,
  Truck,
  Users,
  X,
} from 'lucide-react'

interface SidebarProps {
  isOpen?: boolean
  onClose?: () => void
}

type NavItem = {
  label: string
  href: string
  icon: React.ReactNode
  badge?: number
  activePaths?: string[]
}

type NavGroup = {
  id: string
  label: string
  icon: React.ReactNode
  items: NavItem[]
  badge?: number
}

const iconClass = 'h-[15px] w-[15px]'

const topItems: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/admin/dashboard',
    icon: <LayoutGrid className={iconClass} />,
  },
  {
    label: 'Active Alerts',
    href: '/admin/alerts',
    icon: <Bell className={iconClass} />,
    badge: 5,
  },
]

const groups: NavGroup[] = [
  {
    id: 'g-users',
    label: 'Users',
    icon: <Users className={iconClass} />,
    items: [
      { label: 'Drivers', href: '/admin/users', icon: <Car className={iconClass} />, activePaths: ['/admin/users'] },
      { label: 'Hosts', href: '/admin/hosts', icon: <Home className={iconClass} />, badge: 3 },
    ],
  },
  {
    id: 'g-ops',
    label: 'Operations',
    icon: <CircleDollarSign className={iconClass} />,
    items: [
      { label: 'Spaces', href: '/admin/spaces', icon: <MapPin className={iconClass} /> },
      { label: 'Reservations', href: '/admin/reservations', icon: <Calendar className={iconClass} /> },
      { label: 'Reservation History', href: '/admin/history', icon: <Clock3 className={iconClass} /> },
      { label: 'Overtime', href: '/admin/overtime', icon: <Clock3 className={iconClass} />, badge: 4 },
    ],
  },
  {
    id: 'g-fin',
    label: 'Finance',
    icon: <CircleDollarSign className={iconClass} />,
    items: [
      { label: 'Revenue', href: '/admin/finances', icon: <BarChart3 className={iconClass} /> },
      { label: 'Payouts', href: '/admin/payouts', icon: <Landmark className={iconClass} /> },
      { label: 'Tax / ITBIS', href: '/admin/tax', icon: <ReceiptText className={iconClass} /> },
    ],
  },
  {
    id: 'g-analytics',
    label: 'Analytics',
    icon: <Search className={iconClass} />,
    items: [
      { label: 'Analytics', href: '/admin/analytics', icon: <Search className={iconClass} /> },
      { label: 'No Result', href: '/admin/no-result', icon: <Search className={iconClass} />, badge: 18 },
      { label: 'Geo Heatmap', href: '/admin/geographic-data', icon: <Map className={iconClass} /> },
      { label: 'Ratings', href: '/admin/reviews', icon: <Star className={iconClass} /> },
      { label: 'Vehicles', href: '/admin/vehicles', icon: <Truck className={iconClass} /> },
      { label: 'Availability Calendar', href: '/admin/demand-calendar', icon: <Calendar className={iconClass} /> },
    ],
  },
  {
    id: 'g-support',
    label: 'Support',
    icon: <MessageSquare className={iconClass} />,
    badge: 7,
    items: [
      { label: 'Support Tickets', href: '/admin/support', icon: <MessageSquare className={iconClass} />, badge: 7 },
      { label: 'Legal / Disputes', href: '/admin/legal', icon: <ShieldCheck className={iconClass} /> },
      { label: 'Tech Issues', href: '/admin/technology', icon: <Monitor className={iconClass} /> },
    ],
  },
  {
    id: 'g-config',
    label: 'Configuration',
    icon: <FileText className={iconClass} />,
    items: [
      { label: 'Settings', href: '/admin/config', icon: <FileText className={iconClass} /> },
      { label: 'Algorithms', href: '/admin/algorithms', icon: <Monitor className={iconClass} /> },
      { label: 'Admin Access', href: '/admin/admin-access', icon: <ShieldCheck className={iconClass} /> },
      { label: 'Referrals', href: '/admin/referrals', icon: <Star className={iconClass} /> },
      { label: 'Events / Promos', href: '/admin/events', icon: <Calendar className={iconClass} /> },
      { label: 'System Logs', href: '/admin/logs', icon: <FileText className={iconClass} /> },
    ],
  },
]

function Badge({ value, tone = 'red' }: { value: number; tone?: 'red' | 'orange' }) {
  return (
    <span
      className={`ml-auto inline-flex h-[16px] min-w-[16px] items-center justify-center rounded-full px-[5px] text-[10px] font-extrabold leading-none text-white ${
        tone === 'orange' ? 'bg-[#F59E0B]' : 'bg-[#E83030]'
      }`}
    >
      {value}
    </span>
  )
}

function SidebarItem({
  item,
  pathname,
  onClose,
}: {
  item: NavItem
  pathname: string
  onClose?: () => void
}) {
  const isActive = item.activePaths?.includes(pathname) ?? pathname === item.href

  return (
    <Link
      href={item.href}
      onClick={onClose}
      className={`flex min-h-[31px] items-center gap-[10px] rounded-[7px] px-3 py-[7px] text-[13px] font-medium transition ${
        isActive
          ? 'bg-[#1A56C4] text-white'
          : 'text-[#58709A] hover:bg-[#E8F0FB] hover:text-[#1A56C4]'
      }`}
    >
      <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center">{item.icon}</span>
      <span className="min-w-0 flex-1 truncate">{item.label}</span>
      {item.badge ? <Badge value={item.badge} tone={item.badge === 3 ? 'orange' : 'red'} /> : null}
    </Link>
  )
}

export function AdminSidebar({ isOpen = true, onClose }: SidebarProps) {
  const pathname = usePathname()
  const activeGroupId = useMemo(
    () =>
      groups.find((group) =>
        group.items.some((item) => item.activePaths?.includes(pathname) ?? pathname === item.href)
      )?.id ?? null,
    [pathname]
  )
  const [openGroupId, setOpenGroupId] = useState<string | null>(activeGroupId)

  useEffect(() => {
    setOpenGroupId(activeGroupId)
  }, [activeGroupId])

  const toggleGroup = (groupId: string) => {
    setOpenGroupId((current) => (current === groupId ? null : groupId))
  }

  return (
    <>
      {isOpen && <div className="fixed inset-0 z-40 bg-black/45 lg:hidden" onClick={onClose} />}

      <aside
        className={`fixed bottom-0 left-0 top-0 z-50 flex h-dvh w-[240px] shrink-0 flex-col overflow-hidden border-r border-[#E2E8F0] bg-white text-[#1E2A3A] shadow-2xl transition-transform duration-300 ease-out lg:z-50 lg:translate-x-0 lg:shadow-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-[56px] shrink-0 items-center border-b border-[#E2E8F0] px-[17px]">
          <div className="flex w-full items-center justify-between">
            <div className="flex min-w-0 items-center gap-[10px]">
              <div className="flex h-[29px] w-[29px] shrink-0 items-center justify-center rounded-[7px] bg-[#1A56C4] text-[13px] font-extrabold text-white">
                P
              </div>
              <div className="flex min-w-0 items-center gap-[10px]">
                <h1 className="truncate text-[15px] font-extrabold text-[#1E2A3A]">
                  Parke<span className="text-[#19A96A]">alo</span>
                </h1>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.07em] text-[#6B7A99]">Admin</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="rounded-[7px] p-2 text-[#6B7A99] transition hover:bg-[#FEE8E8] hover:text-[#E83030] lg:hidden"
              aria-label="Close menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <nav className="admin-sidebar-scroll min-h-0 flex-1 overscroll-contain overflow-y-auto overflow-x-hidden px-[7px] py-[12px] [scrollbar-width:thin]">
          <div className="space-y-[1px]">
            {topItems.map((item) => (
              <SidebarItem key={item.label} item={item} pathname={pathname} onClose={onClose} />
            ))}

            {groups.map((group) => (
              <div key={group.id} className="pt-[2px]">
                {(() => {
                  const isOpen = openGroupId === group.id
                  const isActiveGroup = activeGroupId === group.id

                  return (
                    <>
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  className={`flex min-h-[31px] w-full items-center gap-[10px] rounded-[7px] px-3 py-[7px] text-left text-[12px] font-bold transition hover:bg-[#E8F0FB] ${
                    isOpen || isActiveGroup ? 'text-[#004FD8]' : 'text-[#58709A]'
                  }`}
                  aria-expanded={isOpen}
                >
                  <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center">{group.icon}</span>
                  <span className="min-w-0 flex-1 truncate">{group.label}</span>
                  {group.badge ? <Badge value={group.badge} /> : null}
                  <ChevronDown
                    className={`h-[14px] w-[14px] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="space-y-[1px] pb-[2px]">
                    {group.items.map((item) => (
                      <SidebarItem key={`${group.label}-${item.label}`} item={item} pathname={pathname} onClose={onClose} />
                    ))}
                  </div>
                )}
                    </>
                  )
                })()}
              </div>
            ))}
          </div>
        </nav>
      </aside>
    </>
  )
}
