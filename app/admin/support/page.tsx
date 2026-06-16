'use client'

import { LiveManagementPage, StatusBadge } from '@/components/admin/live-management-page'
import { fetchSupport, updateSupportTicket } from '@/lib/api'

export default function SupportPage() {
  return (
    <LiveManagementPage
      title="Support Tickets"
      subtitle="Manage support requests from the app, complaints, messages, and operational follow-up."
      filterLabel="Status"
      filterOptions={[
        { label: 'Open', value: 'open' },
        { label: 'In progress', value: 'in_progress' },
        { label: 'Closed', value: 'closed' },
      ]}
      load={async (_search, status) => {
        const response = await fetchSupport(status)
        return { total: response.total, rows: response.supportTickets }
      }}
      update={updateSupportTicket}
      columns={[
        { key: 'subject', label: 'Subject' },
        { key: 'type', label: 'Type' },
        { key: 'message', label: 'Message' },
        { key: 'status', label: 'Status', render: (row) => <StatusBadge value={row.status} /> },
        { key: 'createdAt', label: 'Created', render: (row) => formatDate(row.createdAt) },
      ]}
      rowTitle={(row) => row.subject || 'Support ticket'}
      rowMeta={(row) => row.message || row.id}
      actions={() => [
        { label: 'Open', payload: { status: 'open' }, tone: 'blue' },
        { label: 'Start Work', payload: { status: 'in_progress' }, tone: 'amber' },
        { label: 'Close Ticket', payload: { status: 'closed' }, tone: 'green' },
      ]}
    />
  )
}

function formatDate(value?: string) {
  if (!value) return ''
  return new Date(value).toLocaleDateString()
}
