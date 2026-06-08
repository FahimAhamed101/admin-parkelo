'use client'

import { useState, useMemo } from 'react'
import { AdminLayoutWrapper } from '@/components/admin/layout-wrapper'
import { FilterBar } from '@/components/common/filter-bar'
import { Pagination } from '@/components/common/pagination'
import { Reservation } from '@/lib/types'
import { getAllReservations } from '@/lib/mock-data'
import { PAYMENT_METHODS } from '@/lib/constants'
import { formatDate } from '@/lib/format'
import { Clock, AlertCircle, CheckCircle, X } from 'lucide-react'

export default function ReservationsPage() {
  const reservations = useMemo(() => getAllReservations(), [])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [hostFilter, setHostFilter] = useState('')
  const [userFilter, setUserFilter] = useState('')
  const [paymentFilter, setPaymentFilter] = useState('')
  const [vehicleFilter, setVehicleFilter] = useState('')
  const [overtimeFilter, setOvertimeFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const hostOptions = useMemo(
    () => Array.from(new Set(reservations.map((reservation) => reservation.hostName)))
      .sort()
      .slice(0, 20)
      .map((host) => ({ label: host, value: host })),
    [reservations]
  )
  const userOptions = useMemo(
    () => Array.from(new Set(reservations.map((reservation) => reservation.userName)))
      .sort()
      .slice(0, 20)
      .map((user) => ({ label: user, value: user })),
    [reservations]
  )

  const filteredReservations = useMemo(() => {
    return reservations.filter((res) => {
      const matchesSearch =
        res.confirmationNumber.includes(searchTerm.toUpperCase()) ||
        res.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        res.spaceName.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = !statusFilter || res.status === statusFilter
      const matchesHost = !hostFilter || res.hostName === hostFilter
      const matchesUser = !userFilter || res.userName === userFilter
      const matchesPayment = !paymentFilter || res.paymentMethod === paymentFilter
      const matchesVehicle = !vehicleFilter || res.vehicleType === vehicleFilter
      const matchesOvertime =
        !overtimeFilter || (overtimeFilter === 'yes' ? res.isOvertime : !res.isOvertime)

      return matchesSearch && matchesStatus && matchesHost && matchesUser && matchesPayment && matchesVehicle && matchesOvertime
    })
  }, [reservations, searchTerm, statusFilter, hostFilter, userFilter, paymentFilter, vehicleFilter, overtimeFilter])

  const paginatedReservations = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredReservations.slice(start, start + itemsPerPage)
  }, [filteredReservations, currentPage])

  const totalPages = Math.ceil(filteredReservations.length / itemsPerPage)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'overtime':
      case 'disputed':
        return <AlertCircle className="w-4 h-4 text-orange-600" />
      case 'cancelled':
      case 'no_show':
        return <X className="w-4 h-4 text-red-600" />
      default:
        return <Clock className="w-4 h-4 text-blue-600" />
    }
  }

  return (
    <AdminLayoutWrapper title="Reservation Management">
      <FilterBar
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        filters={[
          {
            label: 'Status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              { label: 'Confirmed', value: 'confirmed' },
              { label: 'Active', value: 'active' },
              { label: 'Completed', value: 'completed' },
              { label: 'Cancelled', value: 'cancelled' },
              { label: 'Disputed', value: 'disputed' },
              { label: 'No Show', value: 'no_show' },
              { label: 'Overtime', value: 'overtime' },
            ],
          },
          {
            label: 'Host',
            value: hostFilter,
            onChange: setHostFilter,
            options: hostOptions,
          },
          {
            label: 'User',
            value: userFilter,
            onChange: setUserFilter,
            options: userOptions,
          },
          {
            label: 'Payment',
            value: paymentFilter,
            onChange: setPaymentFilter,
            options: PAYMENT_METHODS.map((method) => ({ label: method, value: method })),
          },
          {
            label: 'Vehicle',
            value: vehicleFilter,
            onChange: setVehicleFilter,
            options: Array.from(new Set(reservations.map((reservation) => reservation.vehicleType)))
              .sort()
              .map((type) => ({ label: type, value: type })),
          },
          {
            label: 'Overtime',
            value: overtimeFilter,
            onChange: setOvertimeFilter,
            options: [
              { label: 'Yes', value: 'yes' },
              { label: 'No', value: 'no' },
            ],
          },
        ]}
        placeholder="Search by confirmation, user or space..."
      />

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Confirmation
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                User
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Space
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Overtime
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {paginatedReservations.map((res) => (
              <tr key={res.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4">
                  <p className="text-sm font-mono font-medium text-gray-900">
                    {res.confirmationNumber}
                  </p>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{res.userName}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{res.spaceName}</td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {formatDate(res.startTime)}
                </td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  ${res.amount.toFixed(2)}
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                    {getStatusIcon(res.status)}
                    {res.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {res.isOvertime ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                      <Clock className="w-3 h-3" />
                      {res.overtimeHours}h {res.overtimeMinutes}m
                    </span>
                  ) : (
                    <span className="text-sm text-gray-500">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalItems={filteredReservations.length}
        itemsPerPage={itemsPerPage}
      />
    </AdminLayoutWrapper>
  )
}
