'use client'

import { useMemo, useState } from 'react'
import { AdminLayoutWrapper } from '@/components/admin/layout-wrapper'
import { FilterBar } from '@/components/common/filter-bar'
import { Pagination } from '@/components/common/pagination'
import { StatCard } from '@/components/common/stat-card'
import { getAllReservations, getAllUsers } from '@/lib/mock-data'
import { formatDate } from '@/lib/format'
import { User } from '@/lib/types'
import {
  AlertTriangle,
  BadgeDollarSign,
  Download,
  Eye,
  KeyRound,
  MessageSquare,
  Monitor,
  ShieldAlert,
  ShieldCheck,
  UserRound,
} from 'lucide-react'

function downloadCsv(filename: string, rows: Record<string, string | number | boolean | undefined>[]) {
  const headers = Object.keys(rows[0] ?? {})
  const csv = [
    headers.join(','),
    ...rows.map((row) =>
      headers
        .map((header) => {
          const value = row[header]
          return `"${String(value ?? '').replaceAll('"', '""')}"`
        })
        .join(',')
    ),
  ].join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>(() => getAllUsers())
  const reservations = useMemo(() => getAllReservations(), [])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null)

  const itemsPerPage = 10

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.phone.includes(searchTerm)
      const matchesStatus = !statusFilter || user.accountStatus === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [users, searchTerm, statusFilter])

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredUsers.slice(start, start + itemsPerPage)
  }, [filteredUsers, currentPage])

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / itemsPerPage))
  const selectedUser = users.find((user) => user.id === selectedUserId) ?? null

  const userReservations = useMemo(() => {
    if (!selectedUser) return []
    return reservations.filter((reservation) => reservation.userId === selectedUser.id).slice(0, 8)
  }, [reservations, selectedUser])

  const stats = useMemo(() => {
    const active = users.filter((user) => user.accountStatus === 'active').length
    const suspended = users.filter((user) => user.accountStatus === 'suspended').length
    const blocked = users.filter((user) => user.accountStatus === 'blocked').length
    const underWatch = users.filter((user) => user.underWatch).length
    return { active, suspended, blocked, underWatch }
  }, [users])

  const updateSelectedUser = (updater: (user: User) => User) => {
    if (!selectedUser) return
    setUsers((prev) => prev.map((user) => (user.id === selectedUser.id ? updater(user) : user)))
  }

  const handleExport = () => {
    downloadCsv(
      'users-export.csv',
      filteredUsers.map((user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        status: user.accountStatus,
        credits: user.credits.toFixed(2),
        reservations: user.totalReservations,
        disputes: user.disputesCount,
        chargebacks: user.chargebacksCount,
        under_watch: user.underWatch ?? false,
      }))
    )
  }

  return (
    <AdminLayoutWrapper title="User Management">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Active Users" value={stats.active} icon={<UserRound className="w-6 h-6" />} />
        <StatCard label="Suspended" value={stats.suspended} icon={<ShieldAlert className="w-6 h-6" />} />
        <StatCard label="Blocked" value={stats.blocked} icon={<AlertTriangle className="w-6 h-6" />} />
        <StatCard label="Under Watch" value={stats.underWatch} icon={<Eye className="w-6 h-6" />} />
      </div>

      <FilterBar
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        filters={[
          {
            label: 'Status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              { label: 'Active', value: 'active' },
              { label: 'Suspended', value: 'suspended' },
              { label: 'Inactive', value: 'inactive' },
              { label: 'Blocked', value: 'blocked' },
            ],
          },
        ]}
        onExport={handleExport}
        placeholder="Search by name, email or phone..."
      />

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.6fr)_minmax(360px,1fr)] gap-6">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Reservations</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Credits</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Risk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedUsers.map((user) => (
                <tr
                  key={user.id}
                  onClick={() => setSelectedUserId(user.id)}
                  className={`cursor-pointer transition hover:bg-gray-50 ${selectedUserId === user.id ? 'bg-blue-50/60' : ''}`}
                >
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{user.email}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        user.accountStatus === 'active'
                          ? 'bg-green-100 text-green-800'
                          : user.accountStatus === 'suspended'
                            ? 'bg-yellow-100 text-yellow-800'
                            : user.accountStatus === 'blocked'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {user.accountStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{user.totalReservations}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">${user.credits.toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {user.underWatch ? 'Under watch' : 'Normal'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-6">
          {selectedUser ? (
            <>
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{selectedUser.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{selectedUser.email}</p>
                    <p className="text-xs text-gray-500 mt-2 font-mono">{selectedUser.phone}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                    <Monitor className="w-4 h-4" />
                    {selectedUser.device}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="rounded-lg bg-gray-50 p-4">
                    <p className="text-xs uppercase font-medium text-gray-500">App version</p>
                    <p className="text-sm font-medium text-gray-900 mt-1">{selectedUser.appVersion}</p>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-4">
                    <p className="text-xs uppercase font-medium text-gray-500">Verified ID</p>
                    <p className="text-sm font-medium text-gray-900 mt-1">
                      {selectedUser.idVerified ? 'Verified' : 'Missing'}
                    </p>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-4">
                    <p className="text-xs uppercase font-medium text-gray-500">Last IP</p>
                    <p className="text-sm font-medium text-gray-900 mt-1">{selectedUser.lastLoginIp}</p>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-4">
                    <p className="text-xs uppercase font-medium text-gray-500">Last activity</p>
                    <p className="text-sm font-medium text-gray-900 mt-1">
                      {formatDate(selectedUser.lastActivityDate)}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  <button
                    onClick={() =>
                      updateSelectedUser((user) => ({ ...user, accountStatus: 'suspended' }))
                    }
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-yellow-200 text-yellow-700 hover:bg-yellow-50 text-sm font-medium"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    Suspend
                  </button>
                  <button
                    onClick={() => updateSelectedUser((user) => ({ ...user, accountStatus: 'active' }))}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-green-200 text-green-700 hover:bg-green-50 text-sm font-medium"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Reactivate
                  </button>
                  <button
                    onClick={() => {
                      const amount = window.prompt('Credit amount to apply', '25')
                      const value = Number(amount)
                      if (!Number.isFinite(value) || value <= 0) return
                      updateSelectedUser((user) => ({ ...user, credits: parseFloat((user.credits + value).toFixed(2)) }))
                    }}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-blue-200 text-blue-700 hover:bg-blue-50 text-sm font-medium"
                  >
                    <BadgeDollarSign className="w-4 h-4" />
                    Apply Credit
                  </button>
                  <button
                    onClick={() =>
                      updateSelectedUser((user) => ({ ...user, underWatch: !user.underWatch }))
                    }
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm font-medium"
                  >
                    <Eye className="w-4 h-4" />
                    {selectedUser.underWatch ? 'Remove Watch' : 'Flag Watch'}
                  </button>
                  <button
                    onClick={() => {
                      const note = window.prompt('Internal note', selectedUser.internalNote ?? '')
                      if (note === null) return
                      updateSelectedUser((user) => ({ ...user, internalNote: note }))
                    }}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm font-medium"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Add Note
                  </button>
                  <button
                    onClick={() => alert(`Password reset email queued for ${selectedUser.email}`)}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-orange-200 text-orange-700 hover:bg-orange-50 text-sm font-medium"
                  >
                    <KeyRound className="w-4 h-4" />
                    Reset Password
                  </button>
                  <button
                    onClick={() =>
                      downloadCsv(`user-${selectedUser.id}.csv`, [
                        {
                          id: selectedUser.id,
                          name: selectedUser.name,
                          email: selectedUser.email,
                          phone: selectedUser.phone,
                          status: selectedUser.accountStatus,
                          credits: selectedUser.credits,
                          notes: selectedUser.internalNote ?? '',
                        },
                      ])
                    }
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm font-medium"
                  >
                    <Download className="w-4 h-4" />
                    Export
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Reservations</h3>
                  <span className="text-xs text-gray-500">{userReservations.length} shown</span>
                </div>
                <div className="space-y-3">
                  {userReservations.map((reservation) => (
                    <div key={reservation.id} className="rounded-lg border border-gray-200 p-4">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{reservation.spaceName}</p>
                          <p className="text-xs text-gray-600 mt-1">{reservation.confirmationNumber}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-900">${reservation.amount.toFixed(2)}</p>
                          <p className="text-xs text-gray-600 capitalize">{reservation.status}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 p-6 text-sm text-gray-600">
              Select a user to review their account, compliance risk, and admin actions.
            </div>
          )}
        </div>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalItems={filteredUsers.length}
        itemsPerPage={itemsPerPage}
      />
    </AdminLayoutWrapper>
  )
}
