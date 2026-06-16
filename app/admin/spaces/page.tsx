'use client'

import { LiveManagementPage, StatusBadge } from '@/components/admin/live-management-page'
import { fetchParkings, updateParking } from '@/lib/api'

export default function SpacesPage() {
  return (
    <LiveManagementPage
      title="Space Management"
      subtitle="Approve, reject, pause, and monitor every parking listing in the Parkealo marketplace."
      searchPlaceholder="Search parking, zone, city, or host code..."
      filterLabel="Status"
      filterOptions={[
        { label: 'Active', value: 'active' },
        { label: 'Draft', value: 'draft' },
        { label: 'Under review', value: 'under_review' },
        { label: 'Inactive', value: 'inactive' },
        { label: 'Rejected', value: 'rejected' },
      ]}
      load={async (search, status) => {
        const response = await fetchParkings(search, status)
        return { total: response.total, rows: response.parkings }
      }}
      update={updateParking}
      columns={[
        { key: 'name', label: 'Parking' },
        { key: 'zone', label: 'Zone' },
        { key: 'city', label: 'City' },
        { key: 'spaces', label: 'Spaces', render: (row) => `${row.spaces?.available ?? 0}/${row.spaces?.total ?? 0}` },
        { key: 'rate', label: 'Hourly', render: (row) => row.rate?.hourlyLabel || 'RD$0' },
        { key: 'status', label: 'Status', render: (row) => <StatusBadge value={row.status} /> },
        { key: 'submissionStatus', label: 'Review', render: (row) => <StatusBadge value={row.submissionStatus} /> },
      ]}
      rowTitle={(row) => row.name || 'Parking'}
      rowMeta={(row) => `${row.zone || 'No zone'} - ${row.city || 'No city'}`}
      actions={() => [
        { label: 'Approve + Activate', payload: { status: 'active', submissionStatus: 'approved' }, tone: 'green' },
        { label: 'Send Under Review', payload: { status: 'under_review', submissionStatus: 'under_review' }, tone: 'amber' },
        { label: 'Pause Listing', payload: { status: 'inactive' }, tone: 'blue' },
        { label: 'Reject Listing', payload: { status: 'rejected', submissionStatus: 'rejected' }, tone: 'red' },
      ]}
    />
  )
}
