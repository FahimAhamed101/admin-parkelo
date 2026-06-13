'use client'

import { useMemo, useState } from 'react'
import { AdminLayoutWrapper } from '@/components/admin/layout-wrapper'
import { getAllReservations } from '@/lib/mock-data'
import { formatDate } from '@/lib/format'
import { AlertCircle, Plus, RotateCcw, Truck } from 'lucide-react'

type BlockedPlate = {
  plate: string
  reason: string
  dateAdded: Date
}

const initialBlockedPlates: BlockedPlate[] = [
  { plate: '1234ABC', reason: 'Multiple chargebacks', dateAdded: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
  { plate: '5678DEF', reason: 'Fraud reported', dateAdded: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000) },
  { plate: '9012GHI', reason: 'Unpaid balance', dateAdded: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
  { plate: '3456JKL', reason: 'Stolen vehicle', dateAdded: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
]

export default function VehiclesPage() {
  const reservations = useMemo(() => getAllReservations(), [])
  const [blockedPlates, setBlockedPlates] = useState<BlockedPlate[]>(initialBlockedPlates)

  // Count reservations by vehicle type
  const vehicleTypeCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    reservations.forEach((res) => {
      counts[res.vehicleType] = (counts[res.vehicleType] || 0) + 1
    })
    return Object.entries(counts)
      .map(([type, count]) => ({
        type,
        count,
        percentage: ((count / reservations.length) * 100).toFixed(1),
      }))
      .sort((a, b) => b.count - a.count)
  }, [reservations])

  // Count by reservation type (hourly/daily/monthly)
  const reservationTypeCounts = useMemo(() => {
    const hourly = reservations.filter((r) => {
      const duration = (r.endTime.getTime() - r.startTime.getTime()) / (1000 * 60 * 60)
      return duration < 24
    }).length

    const daily = reservations.filter((r) => {
      const duration = (r.endTime.getTime() - r.startTime.getTime()) / (1000 * 60 * 60)
      return duration >= 24 && duration < 720 // 30 days
    }).length

    const monthly = reservations.filter((r) => {
      const duration = (r.endTime.getTime() - r.startTime.getTime()) / (1000 * 60 * 60)
      return duration >= 720
    }).length

    return [
      { type: 'Hourly', count: hourly, percentage: ((hourly / reservations.length) * 100).toFixed(1) },
      { type: 'Daily', count: daily, percentage: ((daily / reservations.length) * 100).toFixed(1) },
      { type: 'Monthly', count: monthly, percentage: ((monthly / reservations.length) * 100).toFixed(1) },
    ]
  }, [reservations])

  const handleBlockPlate = () => {
    const plate = window.prompt('License plate to block', '')
    if (!plate) return

    const reason = window.prompt('Reason', 'Fraud reported')
    if (!reason) return

    setBlockedPlates((prev) => {
      const normalizedPlate = plate.trim().toUpperCase()
      const nextPlate = { plate: normalizedPlate, reason: reason.trim(), dateAdded: new Date() }
      const exists = prev.some((item) => item.plate === normalizedPlate)
      return exists ? prev.map((item) => (item.plate === normalizedPlate ? nextPlate : item)) : [nextPlate, ...prev]
    })
  }

  return (
    <AdminLayoutWrapper title="Vehicles & Reservation Types">
      {/* Vehicle Type Distribution */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
          <Truck className="w-5 h-5" />
          Vehicle Type Distribution
        </h3>

        <div className="space-y-4">
          {vehicleTypeCounts.map((vehicle) => (
            <div key={vehicle.type}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-900">{vehicle.type}</p>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{vehicle.count} reservations</p>
                  <p className="text-xs text-gray-600">{vehicle.percentage}%</p>
                </div>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all"
                  style={{ width: `${parseFloat(vehicle.percentage)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reservation Type Distribution */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Reservation Type Distribution</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reservationTypeCounts.map((resType) => {
            const colors: Record<string, string> = {
              'Hourly': 'bg-blue-600',
              'Daily': 'bg-green-600',
              'Monthly': 'bg-purple-600',
            }

            return (
              <div key={resType.type} className="bg-gray-50 rounded-lg p-6 text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${colors[resType.type]} text-white mb-4`}>
                  <p className="text-2xl font-bold">{parseFloat(resType.percentage)}%</p>
                </div>
                <p className="text-sm font-medium text-gray-900">{resType.type}</p>
                <p className="text-lg font-bold text-gray-900 mt-2">{resType.count}</p>
                <p className="text-xs text-gray-600">reservations</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Blocked Plates */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
            <AlertCircle className="w-5 h-5 text-red-600" />
            Blocked License Plates
          </h3>
          <button
            onClick={handleBlockPlate}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Block Plate
          </button>
        </div>

        <div className="overflow-hidden rounded-lg border border-gray-200">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                  License Plate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                  Reason
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                  Date Added
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {blockedPlates.map((plate) => (
                <tr key={plate.plate} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <p className="text-sm font-mono font-bold text-gray-900">{plate.plate}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{plate.reason}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {formatDate(plate.dateAdded)}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => setBlockedPlates((prev) => prev.filter((item) => item.plate !== plate.plate))}
                      className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-50"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Unblock
                    </button>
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
