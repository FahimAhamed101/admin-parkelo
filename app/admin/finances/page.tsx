'use client'

import { LiveManagementPage, StatusBadge } from '@/components/admin/live-management-page'
import { fetchWithdrawals, updateWithdrawal } from '@/lib/api'

export default function FinancesPage() {
  return (
    <LiveManagementPage
      title="Finance & Payouts"
      subtitle="Review host withdrawal requests, payout processing, paid records, and cancelled payouts."
      filterLabel="Payout status"
      filterOptions={[
        { label: 'Requested', value: 'requested' },
        { label: 'Processing', value: 'processing' },
        { label: 'Paid', value: 'paid' },
        { label: 'Cancelled', value: 'cancelled' },
      ]}
      load={async (_search, status) => {
        const response = await fetchWithdrawals(status)
        return { total: response.total, rows: response.withdrawals }
      }}
      update={updateWithdrawal}
      columns={[
        { key: 'id', label: 'Withdrawal' },
        { key: 'user', label: 'Host user' },
        { key: 'amountLabel', label: 'Amount' },
        { key: 'currency', label: 'Currency' },
        { key: 'requestedAt', label: 'Requested', render: (row) => formatDate(row.requestedAt) },
        { key: 'status', label: 'Status', render: (row) => <StatusBadge value={row.status} /> },
      ]}
      rowTitle={(row) => row.amountLabel || 'Withdrawal'}
      rowMeta={(row) => `Host user ${row.user || 'unknown'}`}
      actions={() => [
        { label: 'Mark Requested', payload: { status: 'requested' }, tone: 'blue' },
        { label: 'Start Processing', payload: { status: 'processing' }, tone: 'amber' },
        { label: 'Mark Paid', payload: { status: 'paid' }, tone: 'green' },
        { label: 'Cancel Payout', payload: { status: 'cancelled' }, tone: 'red' },
      ]}
    />
  )
}

function formatDate(value?: string) {
  if (!value) return ''
  return new Date(value).toLocaleDateString()
}
