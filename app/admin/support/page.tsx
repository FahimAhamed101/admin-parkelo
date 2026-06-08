'use client'

import { useMemo, useState } from 'react'
import { AdminLayoutWrapper } from '@/components/admin/layout-wrapper'
import { FilterBar } from '@/components/common/filter-bar'
import { Pagination } from '@/components/common/pagination'
import { StatCard } from '@/components/common/stat-card'
import { getSupportTickets } from '@/lib/mock-data'
import { formatDateTime } from '@/lib/format'
import { SupportTicket } from '@/lib/types'
import { Clock3, Headphones, MessageSquare, RotateCcw, Send, TriangleAlert } from 'lucide-react'

export default function SupportPage() {
  const [tickets, setTickets] = useState<SupportTicket[]>(() => getSupportTickets())
  const [searchTerm, setSearchTerm] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null)

  const itemsPerPage = 10

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchesSearch =
        ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.reservationId?.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesPriority = !priorityFilter || ticket.priority === priorityFilter
      const matchesStatus = !statusFilter || ticket.status === statusFilter
      return matchesSearch && matchesPriority && matchesStatus
    })
  }, [tickets, searchTerm, priorityFilter, statusFilter])

  const paginatedTickets = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredTickets.slice(start, start + itemsPerPage)
  }, [filteredTickets, currentPage])

  const totalPages = Math.max(1, Math.ceil(filteredTickets.length / itemsPerPage))
  const selectedTicket = tickets.find((ticket) => ticket.id === selectedTicketId) ?? null

  const stats = useMemo(() => {
    const open = tickets.filter((ticket) => ticket.status !== 'resolved').length
    const highPriority = tickets.filter((ticket) => ticket.priority === 'high').length
    const overdue = tickets.filter((ticket) => ticket.timeOpenHours > 24).length
    const avgOpen = tickets.reduce((sum, ticket) => sum + ticket.timeOpenHours, 0) / Math.max(tickets.length, 1)
    return { open, highPriority, overdue, avgOpen }
  }, [tickets])

  const updateSelectedTicket = (updater: (ticket: SupportTicket) => SupportTicket) => {
    if (!selectedTicket) return
    setTickets((prev) => prev.map((ticket) => (ticket.id === selectedTicket.id ? updater(ticket) : ticket)))
  }

  return (
    <AdminLayoutWrapper title="Support & Disputes Intake">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Open Tickets" value={stats.open} icon={<Headphones className="w-6 h-6" />} />
        <StatCard label="High Priority" value={stats.highPriority} icon={<TriangleAlert className="w-6 h-6" />} />
        <StatCard label="Over 24h" value={stats.overdue} icon={<Clock3 className="w-6 h-6" />} />
        <StatCard label="Avg Open Time" value={`${stats.avgOpen.toFixed(1)}h`} icon={<MessageSquare className="w-6 h-6" />} />
      </div>

      <FilterBar
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        filters={[
          {
            label: 'Priority',
            value: priorityFilter,
            onChange: setPriorityFilter,
            options: [
              { label: 'High', value: 'high' },
              { label: 'Medium', value: 'medium' },
              { label: 'Low', value: 'low' },
            ],
          },
          {
            label: 'Status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              { label: 'Open', value: 'open' },
              { label: 'In Progress', value: 'in_progress' },
              { label: 'Waiting User', value: 'waiting_user' },
              { label: 'Resolved', value: 'resolved' },
            ],
          },
        ]}
        placeholder="Search by subject, user, or reservation..."
      />

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.55fr)_minmax(360px,1fr)] gap-6">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Ticket</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Assigned</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Open</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedTickets.map((ticket) => (
                <tr
                  key={ticket.id}
                  onClick={() => setSelectedTicketId(ticket.id)}
                  className={`cursor-pointer transition hover:bg-gray-50 ${selectedTicketId === ticket.id ? 'bg-blue-50/60' : ''}`}
                >
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-900">{ticket.subject}</p>
                    <p className="text-xs text-gray-500 mt-1">{ticket.userName}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                        ticket.priority === 'high'
                          ? 'bg-red-100 text-red-800'
                          : ticket.priority === 'medium'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 capitalize">{ticket.status.replaceAll('_', ' ')}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{ticket.assignedTo}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{ticket.timeOpenHours}h</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-6">
          {selectedTicket ? (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedTicket.subject}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {selectedTicket.userName} - {selectedTicket.reservationId}
                  </p>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-700 uppercase">
                  {selectedTicket.category.replaceAll('_', ' ')}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs uppercase text-gray-500 font-medium">Opened</p>
                  <p className="text-sm font-medium text-gray-900 mt-1">
                    {formatDateTime(selectedTicket.openedAt)}
                  </p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs uppercase text-gray-500 font-medium">Last response</p>
                  <p className="text-sm font-medium text-gray-900 mt-1">
                    {selectedTicket.lastResponseAt ? formatDateTime(selectedTicket.lastResponseAt) : 'None'}
                  </p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs uppercase text-gray-500 font-medium">Priority</p>
                  <p className="text-sm font-medium text-gray-900 mt-1">{selectedTicket.priority}</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs uppercase text-gray-500 font-medium">Status</p>
                  <p className="text-sm font-medium text-gray-900 mt-1 capitalize">
                    {selectedTicket.status.replaceAll('_', ' ')}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <button
                  onClick={() => updateSelectedTicket((ticket) => ({ ...ticket, status: 'resolved' }))}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-green-200 text-green-700 hover:bg-green-50 text-sm font-medium"
                >
                  <RotateCcw className="w-4 h-4" />
                  Mark Resolved
                </button>
                <button
                  onClick={() => {
                    const assignee = window.prompt('Assign to', selectedTicket.assignedTo)
                    if (assignee === null) return
                    updateSelectedTicket((ticket) => ({ ...ticket, assignedTo: assignee }))
                  }}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-blue-200 text-blue-700 hover:bg-blue-50 text-sm font-medium"
                >
                  <Send className="w-4 h-4" />
                  Reassign
                </button>
                <button
                  onClick={() => alert('Response draft queued to the customer inbox')}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm font-medium"
                >
                  <Headphones className="w-4 h-4" />
                  Reply
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 p-6 text-sm text-gray-600">
              Select a support ticket to review priority, assignment, and resolution status.
            </div>
          )}

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Queue Rules</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>High-priority tickets over 24h should be escalated immediately.</p>
              <p>Payment and reservation failures are routed before general questions.</p>
              <p>Open tickets are treated as active cases until a resolution note is logged.</p>
            </div>
          </div>
        </div>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalItems={filteredTickets.length}
        itemsPerPage={itemsPerPage}
      />
    </AdminLayoutWrapper>
  )
}
