'use client'

import { useMemo } from 'react'
import { AdminLayoutWrapper } from '@/components/admin/layout-wrapper'
import { generateSearchMetrics } from '@/lib/mock-data'
import { formatNumber } from '@/lib/format'
import { BarChart3, MapPin, TrendingUp } from 'lucide-react'

export default function AnalyticsPage() {
  const searchMetrics = useMemo(() => generateSearchMetrics(), [])
  const totalSearches = useMemo(() => searchMetrics.reduce((sum, m) => sum + m.searches, 0), [searchMetrics])
  const totalCompletions = useMemo(() => searchMetrics.reduce((sum, m) => sum + m.completedReservations, 0), [searchMetrics])
  const avgConversion = useMemo(
    () => (searchMetrics.reduce((sum, m) => sum + m.conversionRate, 0) / searchMetrics.length).toFixed(2),
    [searchMetrics]
  )

  const topZones = useMemo(() => [...searchMetrics].sort((a, b) => b.searches - a.searches).slice(0, 5), [searchMetrics])

  return (
    <AdminLayoutWrapper title="Behavioral Analytics">
      {/* Search Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Searches</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{formatNumber(totalSearches)}</p>
              <p className="text-xs text-gray-600 mt-2">Last 30 days</p>
            </div>
            <BarChart3 className="w-6 h-6 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Completed Reservations</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{formatNumber(totalCompletions)}</p>
              <p className="text-xs text-gray-600 mt-2">From searches</p>
            </div>
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Avg Conversion Rate</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{(parseFloat(avgConversion) * 100).toFixed(1)}%</p>
              <p className="text-xs text-gray-600 mt-2">Search to booking</p>
            </div>
            <MapPin className="w-6 h-6 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Zone Heat Map Data */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Zone Search Activity</h3>

        <div className="space-y-4">
          {topZones.map((metric) => {
            const intensity = metric.searches / Math.max(...searchMetrics.map(m => m.searches))
            return (
              <div key={metric.zone}>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-900">{metric.zone}</p>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {formatNumber(metric.searches)} searches
                    </p>
                    <p className="text-xs text-gray-600">
                      {metric.completedReservations} completed ({(metric.conversionRate * 100).toFixed(1)}%)
                    </p>
                  </div>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full transition-all"
                    style={{ width: `${intensity * 100}%` }}
                  ></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* All Zones Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Zone</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Searches</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Completed Reservations</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Conversion Rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {searchMetrics.map((metric) => (
              <tr key={metric.zone} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{metric.zone}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{formatNumber(metric.searches)}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{metric.completedReservations}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  {(metric.conversionRate * 100).toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayoutWrapper>
  )
}
