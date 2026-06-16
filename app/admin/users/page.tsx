'use client'

import { LiveManagementPage, StatusBadge } from '@/components/admin/live-management-page'
import { fetchUsers, updateUser } from '@/lib/api'

export default function UsersPage() {
  return (
    <LiveManagementPage
      title="User Management"
      subtitle="Search every account, promote hosts, verify identities, and control admin roles."
      searchPlaceholder="Search name, email, phone, or plate..."
      filterLabel="Role"
      filterOptions={[
        { label: 'Drivers', value: 'user' },
        { label: 'Hosts', value: 'host' },
        { label: 'Admins', value: 'admin' },
      ]}
      load={async (search, role) => {
        const response = await fetchUsers(search, role)
        return { total: response.total, rows: response.users }
      }}
      update={updateUser}
      columns={[
        { key: 'name', label: 'User' },
        { key: 'email', label: 'Email' },
        { key: 'phoneNumber', label: 'Phone' },
        { key: 'vehiclePlate', label: 'Plate' },
        { key: 'role', label: 'Role', render: (row) => <StatusBadge value={row.role} /> },
      ]}
      rowTitle={(row) => row.name || 'Parkealo user'}
      rowMeta={(row) => row.email || row.phoneNumber || row.id}
      actions={(row) => [
        { label: 'Make Driver', payload: { role: 'user' }, tone: row.role === 'user' ? 'blue' : 'amber' },
        { label: 'Make Host', payload: { role: 'host' }, tone: 'green' },
        { label: 'Make Admin', payload: { role: 'admin', isEmailVerified: true }, tone: 'red' },
        { label: 'Verify Email', payload: { isEmailVerified: true }, tone: 'blue' },
      ]}
    />
  )
}
