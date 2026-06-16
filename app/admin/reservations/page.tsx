'use client'

import { LiveManagementPage, StatusBadge } from '@/components/admin/live-management-page'
import { fetchBookings, updateBooking } from '@/lib/api'

export default function ReservationsPage() {
  return (
    <LiveManagementPage
      title="Reservation Management"
      subtitle="Audit all reservations, payment status, check-in state, approvals, cancellations, and completion."
      searchPlaceholder="Search code, plate, parking, or zone..."
      filterLabel="Status"
      filterOptions={[
        { label: 'Pending host approval', value: 'pending_host_approval' },
        { label: 'Pending check-in', value: 'pending_checkin' },
        { label: 'In progress', value: 'in_progress' },
        { label: 'Completed', value: 'completed' },
        { label: 'Cancelled', value: 'cancelled' },
        { label: 'Declined', value: 'declined' },
        { label: 'Expired', value: 'expired' },
      ]}
      load={async (search, status) => {
        const response = await fetchBookings(search, status)
        return { total: response.total, rows: response.bookings }
      }}
      update={updateBooking}
      columns={[
        { key: 'confirmationCode', label: 'Code' },
        { key: 'parkingName', label: 'Parking' },
        { key: 'vehiclePlate', label: 'Plate' },
        { key: 'date', label: 'Date' },
        { key: 'arrivalTime', label: 'Arrival' },
        { key: 'paidTotalLabel', label: 'Paid' },
        { key: 'status', label: 'Status', render: (row) => <StatusBadge value={row.status} /> },
      ]}
      rowTitle={(row) => row.confirmationCode || 'Reservation'}
      rowMeta={(row) => `${row.parkingName || 'Parking'} - ${row.vehiclePlate || 'Vehicle'}`}
      actions={() => [
        { label: 'Mark In Progress', payload: { status: 'in_progress' }, tone: 'green' },
        { label: 'Complete', payload: { status: 'completed' }, tone: 'blue' },
        { label: 'Cancel', payload: { status: 'cancelled' }, tone: 'amber' },
        { label: 'Decline', payload: { status: 'declined' }, tone: 'red' },
      ]}
    />
  )
}
