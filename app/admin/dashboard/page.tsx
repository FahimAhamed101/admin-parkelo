'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Activity,
  AlertTriangle,
  CalendarCheck,
  CircleDollarSign,
  Home,
  RefreshCw,
  Ticket,
  Users,
} from 'lucide-react'
import { AdminLayoutWrapper } from '@/components/admin/layout-wrapper'
import { AdminDashboard, fetchDashboard } from '@/lib/api'

export default function DashboardPage() {
  const [data, setData] = useState<AdminDashboard | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function load() {
    setError('')
    setLoading(true)
    try {
      setData(await fetchDashboard())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load admin dashboard')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const summary = data?.summary || {}
  const recent = data?.recent
  const bookingBreakdown = data?.breakdowns?.bookingsByStatus || {}
  const submissionBreakdown = data?.breakdowns?.submissionsByStatus || {}

  const stats = useMemo(
    () => [
      { label: 'Users', value: summary.users ?? 0, detail: `${summary.hosts ?? 0} hosts / ${summary.admins ?? 0} admins`, icon: Users, tone: 'blue' },
      { label: 'Active parkings', value: summary.activeParkings ?? 0, detail: `${summary.parkings ?? 0} total spaces`, icon: Home, tone: 'green' },
      { label: 'Bookings', value: summary.bookings ?? 0, detail: `${summary.bookingsToday ?? 0} today`, icon: CalendarCheck, tone: 'amber' },
      { label: 'Revenue', value: summary.revenueLabel ?? 'RD$0', detail: `${summary.pendingPayoutsLabel ?? 'RD$0'} pending payouts`, icon: CircleDollarSign, tone: 'green' },
      { label: 'Open support', value: summary.supportOpen ?? 0, detail: 'Tickets requiring attention', icon: Ticket, tone: 'red' },
      { label: 'Platform assets', value: summary.vehicles ?? 0, detail: `${summary.paymentMethods ?? 0} payment methods`, icon: Activity, tone: 'blue' },
    ],
    [summary]
  )

  return (
    <AdminLayoutWrapper title="Live Admin Dashboard">
      <section className="rounded-[8px] border border-[#E2E8F0] bg-white px-5 py-4 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#1A56C4]">Backend connected</p>
            <h1 className="mt-1 text-2xl font-black text-[#1E2A3A]">Parkealo control center</h1>
            <p className="mt-1 text-sm text-[#6B7A99]">Manage users, hosts, spaces, reservations, payouts, and support from live API data.</p>
          </div>
          <button
            type="button"
            onClick={load}
            className="inline-flex items-center gap-2 rounded-[8px] bg-[#1A56C4] px-4 py-2.5 text-sm font-black text-white shadow-sm"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        </div>
      </section>

      {error ? (
        <div className="rounded-[8px] border border-rose-200 bg-rose-50 p-4 text-sm font-bold text-rose-700">{error}</div>
      ) : null}

      {loading ? (
        <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-8 text-center text-sm font-bold text-[#6B7A99]">
          Loading live admin data...
        </div>
      ) : (
        <>
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </section>

          <section className="grid gap-4 xl:grid-cols-2">
            <Breakdown title="Booking status" values={bookingBreakdown} />
            <Breakdown title="Listing review queue" values={submissionBreakdown} />
          </section>

          <section className="grid gap-4 xl:grid-cols-[1.1fr_.9fr]">
            <Panel title="Recent bookings">
              {(recent?.bookings || []).map((booking) => (
                <Row
                  key={booking.id}
                  title={booking.confirmationCode}
                  meta={`${booking.parkingName} - ${booking.vehiclePlate}`}
                  value={booking.paidTotalLabel}
                  badge={booking.status}
                />
              ))}
            </Panel>
            <Panel title="Support queue">
              {(recent?.supportTickets || []).map((ticket) => (
                <Row key={ticket.id} title={ticket.subject} meta={ticket.message} value={ticket.type} badge={ticket.status} />
              ))}
              {!recent?.supportTickets?.length ? <Empty text="No support tickets yet." /> : null}
            </Panel>
          </section>

          <section className="grid gap-4 xl:grid-cols-2">
            <Panel title="Newest users">
              {(recent?.users || []).map((user) => (
                <Row key={user.id} title={user.name} meta={user.email || user.phoneNumber || user.id} value={user.role} badge={user.role} />
              ))}
            </Panel>
            <Panel title="Newest parkings">
              {(recent?.parkings || []).map((parking) => (
                <Row
                  key={parking.id}
                  title={parking.name}
                  meta={`${parking.zone || 'No zone'} - ${parking.city || 'No city'}`}
                  value={parking.rate?.hourlyLabel || 'RD$0'}
                  badge={parking.status}
                />
              ))}
            </Panel>
          </section>
        </>
      )}
    </AdminLayoutWrapper>
  )
}

function StatCard({
  label,
  value,
  detail,
  icon: Icon,
  tone,
}: {
  label: string
  value: string | number
  detail: string
  icon: any
  tone: string
}) {
  const colors: Record<string, string> = {
    blue: 'bg-[#E8F0FB] text-[#1A56C4]',
    green: 'bg-[#E6F7F0] text-[#13855A]',
    amber: 'bg-[#FEF3C7] text-[#B88700]',
    red: 'bg-[#FEE8E8] text-[#E83030]',
  }

  return (
    <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-[#6B7A99]">{label}</p>
          <p className="mt-3 text-3xl font-black text-[#1E2A3A]">{value}</p>
          <p className="mt-2 text-xs font-semibold text-[#6B7A99]">{detail}</p>
        </div>
        <span className={`flex h-11 w-11 items-center justify-center rounded-[8px] ${colors[tone]}`}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
    </div>
  )
}

function Breakdown({ title, values }: { title: string; values: Record<string, number> }) {
  const total = Object.values(values).reduce((sum, value) => sum + value, 0)
  return (
    <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-black text-[#1E2A3A]">{title}</h2>
      <div className="mt-4 space-y-3">
        {Object.entries(values).map(([label, value]) => (
          <div key={label}>
            <div className="mb-1 flex justify-between text-sm font-bold">
              <span className="capitalize text-[#58709A]">{label.replaceAll('_', ' ')}</span>
              <span className="text-[#1E2A3A]">{value}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#E8F0FB]">
              <div className="h-full rounded-full bg-[#1A56C4]" style={{ width: `${total ? Math.max((value / total) * 100, 6) : 0}%` }} />
            </div>
          </div>
        ))}
        {!Object.keys(values).length ? <Empty text="No data yet." /> : null}
      </div>
    </div>
  )
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-white shadow-sm">
      <div className="border-b border-[#E2E8F0] px-5 py-4">
        <h2 className="text-lg font-black text-[#1E2A3A]">{title}</h2>
      </div>
      <div className="divide-y divide-[#E2E8F0]">{children}</div>
    </div>
  )
}

function Row({ title, meta, value, badge }: { title: string; meta: string; value: string; badge: string }) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4">
      <div className="min-w-0">
        <p className="truncate text-sm font-black text-[#1E2A3A]">{title}</p>
        <p className="mt-1 truncate text-xs font-semibold text-[#6B7A99]">{meta}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className="text-sm font-black text-[#13855A]">{value}</span>
        <span className="rounded-full bg-[#E8F0FB] px-2.5 py-1 text-[11px] font-black capitalize text-[#1A56C4]">
          {badge.replaceAll('_', ' ')}
        </span>
      </div>
    </div>
  )
}

function Empty({ text }: { text: string }) {
  return (
    <div className="p-5 text-center text-sm font-bold text-[#6B7A99]">
      <AlertTriangle className="mx-auto mb-2 h-5 w-5 text-[#F59E0B]" />
      {text}
    </div>
  )
}
