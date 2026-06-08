'use client'

import { useState, useMemo } from 'react'
import { AdminLayoutWrapper } from '@/components/admin/layout-wrapper'
import { StatCard } from '@/components/common/stat-card'
import {
  Users,
  TrendingUp,
  Activity,
  ParkingCircle,
  AlertCircle,
  CreditCard,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react'
import {
  generateDashboardMetrics,
  getLastTransactions,
  getActiveAlerts,
  getOvertimeCards,
} from '@/lib/mock-data'
import { formatDate } from '@/lib/format'
import { PeriodType } from '@/lib/types'
import { generatePeriodKPIs } from '@/lib/mock-data'

export default function DashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodType>(PeriodType.TODAY)

  const metrics = useMemo(() => generateDashboardMetrics(), [])
  const transactions = useMemo(() => getLastTransactions(), [])
  const alerts = useMemo(() => getActiveAlerts(), [])
  const overtimeCards = useMemo(() => getOvertimeCards(), [])
  const periodKPIs = useMemo(() => generatePeriodKPIs(selectedPeriod), [selectedPeriod])

  return (
    <AdminLayoutWrapper title="Dashboard">
      <section className="overflow-hidden rounded-lg border border-slate-800 bg-slate-950 text-white shadow-sm">
        <div className="grid gap-6 p-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.85fr)]">
          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Live operations
            </div>
            <h3 className="max-w-2xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Parkealo control center for reservations, payments, and operational risk.
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
              Monitor live demand, revenue, overtime, and compliance signals from one unified admin surface.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="rounded-md border border-white/10 bg-white/5 px-3 py-1">Real-time metrics</span>
              <span className="rounded-md border border-white/10 bg-white/5 px-3 py-1">Compliance ready</span>
              <span className="rounded-md border border-white/10 bg-white/5 px-3 py-1">Operations first</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.12em] text-slate-400">System health</p>
              <p className="mt-3 text-2xl font-semibold text-white">{(metrics.systemHealth * 100).toFixed(1)}%</p>
              <p className="mt-2 text-xs text-emerald-300">Stable across core services</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.12em] text-slate-400">Today&apos;s revenue</p>
              <p className="mt-3 text-2xl font-semibold text-white">
                ${(metrics.todayRevenue / 1000).toFixed(1)}K
              </p>
              <p className="mt-2 text-xs text-sky-300">Live gross revenue</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.12em] text-slate-400">Active reservations</p>
              <p className="mt-3 text-2xl font-semibold text-white">{metrics.activeReservations}</p>
              <p className="mt-2 text-xs text-violet-300">Currently in progress</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.12em] text-slate-400">Connected users</p>
              <p className="mt-3 text-2xl font-semibold text-white">{metrics.connectedUsers}</p>
              <p className="mt-2 text-xs text-amber-300">Online right now</p>
            </div>
          </div>
        </div>
      </section>

      {/* Real-time Metrics */}
      <div className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Overview</p>
            <h3 className="text-xl font-semibold text-slate-950">Real-time Metrics</h3>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Active Reservations"
            value={metrics.activeReservations}
            unit="ongoing"
            trend={12}
            icon={<Activity className="w-6 h-6" />}
            tone="blue"
          />
          <StatCard
            label="Today&apos;s Revenue"
            value={`$${(metrics.todayRevenue / 1000).toFixed(1)}K`}
            unit="USD"
            trend={8}
            icon={<CreditCard className="w-6 h-6" />}
            tone="emerald"
          />
          <StatCard
            label="Connected Users"
            value={metrics.connectedUsers}
            unit="active"
            trend={5}
            icon={<Users className="w-6 h-6" />}
            tone="amber"
          />
          <StatCard
            label="Occupied Spaces"
            value={metrics.occupiedSpaces}
            unit={`/${metrics.totalSpaces}`}
            trend={-2}
            icon={<ParkingCircle className="w-6 h-6" />}
            tone="rose"
          />
        </div>
      </div>

      {/* Period KPIs */}
      <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Selected period</p>
            <h3 className="text-xl font-semibold text-slate-950">Period KPIs</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.values(PeriodType).map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  selectedPeriod === period
                    ? 'bg-slate-950 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Completed Reservations"
            value={periodKPIs.completedReservations}
            trend={10}
            tone="emerald"
          />
          <StatCard
            label="Cancelled Reservations"
            value={periodKPIs.cancelledReservations}
            trend={-5}
            tone="rose"
          />
          <StatCard
            label="Abandoned Reservations"
            value={periodKPIs.abandonedReservations}
            trend={3}
            tone="amber"
          />
          <StatCard
            label="Average Ticket"
            value={`$${periodKPIs.averageTicket.toFixed(2)}`}
            unit="USD"
            trend={2}
            tone="blue"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <StatCard
            label="Total Gross Revenue"
            value={`$${(periodKPIs.totalGrossRevenue / 1000).toFixed(1)}K`}
            unit="USD"
            trend={15}
            tone="slate"
          />
          <StatCard
            label="Parkealo Net Revenue"
            value={`$${(periodKPIs.parkealoNetRevenue / 1000).toFixed(1)}K`}
            unit="USD"
            trend={12}
            tone="emerald"
          />
          <StatCard
            label="Tax Collected (ITBIS)"
            value={`$${(periodKPIs.taxCollected / 1000).toFixed(1)}K`}
            unit="USD"
            trend={8}
            tone="amber"
          />
        </div>
      </div>

      {/* Alerts Panel */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-950">
          <AlertCircle className="w-5 h-5 text-red-600" />
          Active Alerts ({alerts.length})
        </h3>
        <div className="grid grid-cols-1 gap-3">
          {alerts.slice(0, 5).map((alert) => (
            <div
              key={alert.id}
              className={`rounded-lg border p-4 ${
                alert.severity === 'high'
                  ? 'border-rose-200 bg-rose-50/80'
                  : alert.severity === 'medium'
                    ? 'border-amber-200 bg-amber-50/80'
                    : 'border-blue-500 bg-blue-50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-medium text-slate-950">{alert.title}</h4>
                  <p className="mt-1 text-sm text-slate-600">{alert.description}</p>
                </div>
                <span className="rounded-md border border-white/60 bg-white/90 px-3 py-1 text-xs font-medium capitalize text-slate-600 shadow-sm">
                  {alert.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Overtime Tracking */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-950">
          <TrendingUp className="w-5 h-5 text-orange-600" />
          Active Overtime ({overtimeCards.length})
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {overtimeCards.slice(0, 6).map((card) => (
            <div key={card.id} className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm font-medium text-slate-950">{card.userName}</p>
                  <p className="text-xs text-slate-500">{card.spaceName}</p>
                </div>
                <span className={`rounded-md px-2 py-1 text-xs font-medium ${
                  card.chargeStatus === 'charged'
                    ? 'bg-green-100 text-green-800'
                    : card.chargeStatus === 'error'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {card.chargeStatus}
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Overtime:</span>
                  <span className="font-medium text-slate-950">
                    {card.overtimeHours}h {card.overtimeMinutes}m
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Amount:</span>
                  <span className="font-medium text-slate-950">
                    ${card.accumulatedAmount.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Plate:</span>
                  <span className="font-mono text-slate-950">{card.plateNumber}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Finance</p>
            <h3 className="text-lg font-semibold text-slate-950">Recent Transactions</h3>
          </div>
          <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-950">
            View all
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[760px]">
            <thead className="border-b border-slate-200 bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-[0.12em] text-slate-500">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-[0.12em] text-slate-500">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-[0.12em] text-slate-500">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-[0.12em] text-slate-500">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-[0.12em] text-slate-500">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {transactions.map((txn) => (
                <tr key={txn.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-sm font-mono text-slate-950">{txn.id}</td>
                  <td className="px-6 py-4 text-sm text-slate-700 capitalize">{txn.type}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-950">
                    ${txn.amount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`inline-flex items-center rounded-md px-3 py-1 text-xs font-medium ${
                      txn.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : txn.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                    }`}>
                      {txn.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {formatDate(txn.date)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayoutWrapper>
  )
}
