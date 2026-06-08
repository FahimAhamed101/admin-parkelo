'use client'

import { useMemo, useState } from 'react'
import { AdminLayoutWrapper } from '@/components/admin/layout-wrapper'
import { FilterBar } from '@/components/common/filter-bar'
import { Pagination } from '@/components/common/pagination'
import { StatCard } from '@/components/common/stat-card'
import { getDisputes } from '@/lib/mock-data'
import { formatDate, formatDateTime } from '@/lib/format'
import { DisputeRecord } from '@/lib/types'
import { AlertTriangle, Clock4, Gavel, Handshake, RotateCcw, ShieldQuestion } from 'lucide-react'

export default function DisputesPage() {
  const [disputes, setDisputes] = useState<DisputeRecord[]>(() => getDisputes())
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedDisputeId, setSelectedDisputeId] = useState<string | null>(null)

  const itemsPerPage = 10

  const filteredDisputes = useMemo(() => {
    return disputes.filter((dispute) => {
      const matchesSearch =
        dispute.reservationId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dispute.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dispute.hostName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dispute.reason.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = !statusFilter || dispute.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [disputes, searchTerm, statusFilter])

  const paginatedDisputes = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredDisputes.slice(start, start + itemsPerPage)
  }, [filteredDisputes, currentPage])

  const totalPages = Math.max(1, Math.ceil(filteredDisputes.length / itemsPerPage))
  const selectedDispute = disputes.find((dispute) => dispute.id === selectedDisputeId) ?? null

  const stats = useMemo(() => {
    const open = disputes.filter((dispute) => dispute.status !== 'resolved').length
    const underReview = disputes.filter((dispute) => dispute.status === 'under_review').length
    const totalAmount = disputes.reduce((sum, dispute) => sum + dispute.amountInQuestion, 0)
    const overdue = disputes.filter((dispute) => dispute.deadline.getTime() < Date.now()).length
    return { open, underReview, totalAmount, overdue }
  }, [disputes])

  const updateSelectedDispute = (updater: (dispute: DisputeRecord) => DisputeRecord) => {
    if (!selectedDispute) return
    setDisputes((prev) => prev.map((dispute) => (dispute.id === selectedDispute.id ? updater(dispute) : dispute)))
  }

  return (
    <AdminLayoutWrapper title="Disputes">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Open Cases" value={stats.open} icon={<ShieldQuestion className="w-6 h-6" />} />
        <StatCard label="Under Review" value={stats.underReview} icon={<Gavel className="w-6 h-6" />} />
        <StatCard label="Amount in Question" value={`$${stats.totalAmount.toFixed(0)}`} icon={<AlertTriangle className="w-6 h-6" />} />
        <StatCard label="Overdue" value={stats.overdue} icon={<Clock4 className="w-6 h-6" />} />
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
              { label: 'Open', value: 'open' },
              { label: 'Waiting Evidence', value: 'waiting_evidence' },
              { label: 'Under Review', value: 'under_review' },
              { label: 'Resolved', value: 'resolved' },
            ],
          },
        ]}
        placeholder="Search by reservation, user, host or reason..."
      />

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.55fr)_minmax(360px,1fr)] gap-6">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Reservation</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">User / Host</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Deadline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedDisputes.map((dispute) => (
                <tr
                  key={dispute.id}
                  onClick={() => setSelectedDisputeId(dispute.id)}
                  className={`cursor-pointer transition hover:bg-gray-50 ${selectedDisputeId === dispute.id ? 'bg-blue-50/60' : ''}`}
                >
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-900">{dispute.reservationId}</p>
                    <p className="text-xs text-gray-500 mt-1">{dispute.reason}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    <p>{dispute.userName}</p>
                    <p className="text-xs text-gray-500">{dispute.hostName}</p>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    ${dispute.amountInQuestion.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 capitalize">
                      {dispute.status.replaceAll('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{formatDate(dispute.deadline)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-6">
          {selectedDispute ? (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedDispute.reservationId}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {selectedDispute.userName} vs {selectedDispute.hostName}
                  </p>
                </div>
                <span className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                  {selectedDispute.status.replaceAll('_', ' ')}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs uppercase text-gray-500 font-medium">Opened</p>
                  <p className="text-sm font-medium text-gray-900 mt-1">{formatDateTime(selectedDispute.createdAt)}</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs uppercase text-gray-500 font-medium">Deadline</p>
                  <p className="text-sm font-medium text-gray-900 mt-1">{formatDateTime(selectedDispute.deadline)}</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs uppercase text-gray-500 font-medium">Reason</p>
                  <p className="text-sm font-medium text-gray-900 mt-1">{selectedDispute.reason}</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs uppercase text-gray-500 font-medium">Outcome</p>
                  <p className="text-sm font-medium text-gray-900 mt-1">{selectedDispute.outcome ?? 'Pending'}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <button
                  onClick={() => updateSelectedDispute((dispute) => ({ ...dispute, status: 'under_review' }))}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-yellow-200 text-yellow-700 hover:bg-yellow-50 text-sm font-medium"
                >
                  <Gavel className="w-4 h-4" />
                  Under Review
                </button>
                <button
                  onClick={() => updateSelectedDispute((dispute) => ({ ...dispute, status: 'resolved', outcome: 'user' }))}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-green-200 text-green-700 hover:bg-green-50 text-sm font-medium"
                >
                  <Handshake className="w-4 h-4" />
                  Resolve for User
                </button>
                <button
                  onClick={() => updateSelectedDispute((dispute) => ({ ...dispute, status: 'resolved', outcome: 'host' }))}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-blue-200 text-blue-700 hover:bg-blue-50 text-sm font-medium"
                >
                  <ShieldQuestion className="w-4 h-4" />
                  Resolve for Host
                </button>
                <button
                  onClick={() => updateSelectedDispute((dispute) => ({ ...dispute, status: 'resolved', outcome: 'mutual' }))}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm font-medium"
                >
                  <RotateCcw className="w-4 h-4" />
                  Mutual Agreement
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 p-6 text-sm text-gray-600">
              Select a dispute to review evidence, deadlines, and final resolution.
            </div>
          )}

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Escalation Rule</h3>
            <p className="text-sm text-gray-600">
              Overdue disputes should be escalated to support or insurance before the deadline expires.
            </p>
          </div>
        </div>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalItems={filteredDisputes.length}
        itemsPerPage={itemsPerPage}
      />
    </AdminLayoutWrapper>
  )
}
