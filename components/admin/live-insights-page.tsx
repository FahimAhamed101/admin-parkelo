'use client'

import { useEffect, useMemo, useState } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'
import { fetchDashboard, type AdminDashboard } from '@/lib/api'
import { AdminLayoutWrapper } from './layout-wrapper'

type InsightMetric = {
  label: string
  value: (data: AdminDashboard) => string | number
  detail: (data: AdminDashboard) => string
}

type InsightList = {
  title: string
  rows: (data: AdminDashboard) => Record<string, any>[]
  columns: { label: string; value: (row: Record<string, any>) => string | number }[]
}

export function LiveInsightsPage({
  title,
  subtitle,
  metrics,
  lists,
}: {
  title: string
  subtitle: string
  metrics: InsightMetric[]
  lists: InsightList[]
}) {
  const [data, setData] = useState<AdminDashboard | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function load() {
    setError('')
    setLoading(true)
    try {
      setData(await fetchDashboard())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load live admin data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const renderedMetrics = useMemo(() => (data ? metrics.map((metric) => ({
    label: metric.label,
    value: metric.value(data),
    detail: metric.detail(data),
  })) : []), [data, metrics])

  return (
    <AdminLayoutWrapper title={title}>
      <section className="rounded-[8px] border border-[#E2E8F0] bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#1A56C4]">Live backend module</p>
            <h1 className="mt-1 text-2xl font-black text-[#1E2A3A]">{title}</h1>
            <p className="mt-1 text-sm text-[#6B7A99]">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={load}
            className="inline-flex items-center gap-2 rounded-[8px] border border-[#C5D8F8] bg-[#E8F0FB] px-4 py-2.5 text-sm font-black text-[#1A56C4]"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        </div>
      </section>

      {error ? <div className="rounded-[8px] border border-rose-200 bg-rose-50 p-4 text-sm font-bold text-rose-700">{error}</div> : null}

      {loading || !data ? (
        <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-8 text-center text-sm font-bold text-[#6B7A99]">
          Loading live data...
        </div>
      ) : (
        <>
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {renderedMetrics.map((metric) => (
              <div key={metric.label} className="rounded-[8px] border border-[#E2E8F0] bg-white p-5 shadow-sm">
                <p className="text-sm font-bold text-[#6B7A99]">{metric.label}</p>
                <p className="mt-3 text-3xl font-black text-[#1E2A3A]">{metric.value}</p>
                <p className="mt-2 text-xs font-semibold text-[#6B7A99]">{metric.detail}</p>
              </div>
            ))}
          </section>

          <section className="grid gap-4 xl:grid-cols-2">
            {lists.map((list) => (
              <div key={list.title} className="overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-white shadow-sm">
                <div className="border-b border-[#E2E8F0] px-5 py-4">
                  <h2 className="text-lg font-black text-[#1E2A3A]">{list.title}</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] border-collapse text-left">
                    <thead className="bg-[#F3F6FA] text-xs uppercase text-[#6B7A99]">
                      <tr>
                        {list.columns.map((column) => (
                          <th key={column.label} className="px-5 py-3 font-black">{column.label}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {list.rows(data).map((row, index) => (
                        <tr key={row.id || index}>
                          {list.columns.map((column) => (
                            <td key={column.label} className="px-5 py-4 text-sm font-semibold text-[#1E2A3A]">
                              {column.value(row)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {!list.rows(data).length ? (
                  <div className="p-6 text-center text-sm font-bold text-[#6B7A99]">
                    <AlertTriangle className="mx-auto mb-2 h-5 w-5 text-[#F59E0B]" />
                    No live records yet.
                  </div>
                ) : null}
              </div>
            ))}
          </section>
        </>
      )}
    </AdminLayoutWrapper>
  )
}

export const commonMetrics = {
  users: { label: 'Users', value: (data: AdminDashboard) => data.summary.users || 0, detail: (data: AdminDashboard) => `${data.summary.hosts || 0} hosts / ${data.summary.admins || 0} admins` },
  parkings: { label: 'Parkings', value: (data: AdminDashboard) => data.summary.parkings || 0, detail: (data: AdminDashboard) => `${data.summary.activeParkings || 0} active listings` },
  bookings: { label: 'Bookings', value: (data: AdminDashboard) => data.summary.bookings || 0, detail: (data: AdminDashboard) => `${data.summary.bookingsToday || 0} today` },
  revenue: { label: 'Revenue', value: (data: AdminDashboard) => data.summary.revenueLabel || 'RD$0', detail: (data: AdminDashboard) => `${data.summary.pendingPayoutsLabel || 'RD$0'} pending payouts` },
  support: { label: 'Open support', value: (data: AdminDashboard) => data.summary.supportOpen || 0, detail: () => 'Tickets not yet closed' },
}

export const commonLists = {
  bookings: {
    title: 'Recent bookings',
    rows: (data: AdminDashboard) => data.recent.bookings,
    columns: [
      { label: 'Code', value: (row: Record<string, any>) => row.confirmationCode || '' },
      { label: 'Parking', value: (row: Record<string, any>) => row.parkingName || '' },
      { label: 'Status', value: (row: Record<string, any>) => String(row.status || '').replaceAll('_', ' ') },
      { label: 'Paid', value: (row: Record<string, any>) => row.paidTotalLabel || 'RD$0' },
    ],
  },
  parkings: {
    title: 'Recent parkings',
    rows: (data: AdminDashboard) => data.recent.parkings,
    columns: [
      { label: 'Name', value: (row: Record<string, any>) => row.name || '' },
      { label: 'Zone', value: (row: Record<string, any>) => row.zone || '' },
      { label: 'Status', value: (row: Record<string, any>) => String(row.status || '').replaceAll('_', ' ') },
      { label: 'Spaces', value: (row: Record<string, any>) => `${row.spaces?.available ?? 0}/${row.spaces?.total ?? 0}` },
    ],
  },
  support: {
    title: 'Support queue',
    rows: (data: AdminDashboard) => data.recent.supportTickets,
    columns: [
      { label: 'Subject', value: (row: Record<string, any>) => row.subject || '' },
      { label: 'Type', value: (row: Record<string, any>) => row.type || '' },
      { label: 'Status', value: (row: Record<string, any>) => String(row.status || '').replaceAll('_', ' ') },
    ],
  },
  users: {
    title: 'Newest users',
    rows: (data: AdminDashboard) => data.recent.users,
    columns: [
      { label: 'Name', value: (row: Record<string, any>) => row.name || '' },
      { label: 'Email', value: (row: Record<string, any>) => row.email || row.phoneNumber || '' },
      { label: 'Role', value: (row: Record<string, any>) => row.role || '' },
    ],
  },
}
