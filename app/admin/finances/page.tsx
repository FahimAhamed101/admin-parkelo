'use client'

import { useMemo } from 'react'
import { AdminLayoutWrapper } from '@/components/admin/layout-wrapper'
import { StatCard } from '@/components/common/stat-card'
import { generateRevenueData, getAllReservations } from '@/lib/mock-data'
import { formatDate } from '@/lib/format'
import { TrendingUp, AlertCircle, CreditCard, DollarSign } from 'lucide-react'

export default function FinancesPage() {
  const revenueData = useMemo(() => generateRevenueData(30), [])
  const reservations = useMemo(() => getAllReservations(), [])

  const totalRevenue = useMemo(() => revenueData.reduce((sum, d) => sum + d.amount, 0), [revenueData])
  const totalTax = useMemo(() => revenueData.reduce((sum, d) => sum + d.taxAmount, 0), [revenueData])
  const netRevenue = useMemo(() => revenueData.reduce((sum, d) => sum + d.netAmount, 0), [revenueData])
  const avgDaily = useMemo(() => totalRevenue / revenueData.length, [totalRevenue, revenueData.length])

  const completedReservations = reservations.filter((r) => r.status === 'completed')
  const pendingPayouts = reservations.filter((r) => r.paymentStatus === 'pending').length

  return (
    <AdminLayoutWrapper title="Finances & Payments">
      {/* Key Metrics */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Gross Revenue"
            value={`$${(totalRevenue / 1000).toFixed(1)}K`}
            trend={12}
            icon={<DollarSign className="w-6 h-6" />}
          />
          <StatCard
            label="Net Revenue (After Tax & Commission)"
            value={`$${(netRevenue / 1000).toFixed(1)}K`}
            trend={10}
            icon={<TrendingUp className="w-6 h-6" />}
          />
          <StatCard
            label="Tax Collected (ITBIS)"
            value={`$${(totalTax / 1000).toFixed(1)}K`}
            trend={15}
            icon={<AlertCircle className="w-6 h-6" />}
          />
          <StatCard
            label="Average Daily Revenue"
            value={`$${avgDaily.toFixed(0)}`}
            icon={<CreditCard className="w-6 h-6" />}
          />
        </div>
      </div>

      {/* Revenue Chart Data */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Revenue (30 Days)</h3>
        <div className="space-y-3">
          {revenueData.slice(-7).map((day, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {formatDate(day.date)}
                </p>
              </div>
              <div className="flex items-center gap-6">
                <div>
                  <p className="text-xs text-gray-600 uppercase font-medium">Gross</p>
                  <p className="text-sm font-medium text-gray-900">
                    ${day.amount.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 uppercase font-medium">Tax</p>
                  <p className="text-sm font-medium text-orange-600">
                    ${day.taxAmount.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 uppercase font-medium">Net</p>
                  <p className="text-sm font-medium text-green-600">
                    ${day.netAmount.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Host Payouts */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Host Payouts Queue</h3>
        <div className="space-y-3">
          {reservations
            .filter((r) => r.paymentStatus === 'pending' || r.paymentStatus === 'completed')
            .slice(0, 5)
            .map((res) => (
              <div key={res.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">{res.hostName}</p>
                  <p className="text-xs text-gray-600 mt-1">
                    Reservation: {res.confirmationNumber}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-sm font-medium text-gray-900">
                    ${res.amount.toFixed(2)}
                  </p>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    res.paymentStatus === 'completed'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {res.paymentStatus}
                  </span>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Payment Processor Stats */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Processor (Cardnet)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-600 uppercase font-medium">Approval Rate</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">92.5%</p>
            <p className="text-xs text-green-600 font-medium mt-2">Above 85% target</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-600 uppercase font-medium">Total Transactions</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{completedReservations.length}</p>
            <p className="text-xs text-gray-600 font-medium mt-2">Last 30 days</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-600 uppercase font-medium">Pending Payouts</p>
            <p className="text-3xl font-bold text-orange-600 mt-2">{pendingPayouts}</p>
            <p className="text-xs text-orange-600 font-medium mt-2">Requires attention</p>
          </div>
        </div>
      </div>
    </AdminLayoutWrapper>
  )
}
