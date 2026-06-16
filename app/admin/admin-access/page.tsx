'use client'

import { LiveManagementPage, StatusBadge } from '@/components/admin/live-management-page'
import { fetchUsers, updateUser } from '@/lib/api'

export default function AdminAccessPage() {
  return (
    <LiveManagementPage
      title="Admin Access"
      subtitle="Manage administrator accounts and role access. Changes are saved directly to the backend user model."
      searchPlaceholder="Search admin name, email, or phone..."
      load={async (search) => {
        const response = await fetchUsers(search, 'admin')
        return { total: response.total, rows: response.users }
      }}
      update={updateUser}
      columns={[
        { key: 'name', label: 'Admin' },
        { key: 'email', label: 'Email' },
        { key: 'phoneNumber', label: 'Phone' },
        { key: 'role', label: 'Role', render: (row) => <StatusBadge value={row.role} /> },
        { key: 'isEmailVerified', label: 'Verified', render: (row) => row.isEmailVerified ? 'Yes' : 'No' },
      ]}
      rowTitle={(row) => row.name || 'Admin'}
      rowMeta={(row) => row.email || row.id}
      actions={() => [
        { label: 'Verify Admin', payload: { role: 'admin', isEmailVerified: true, isPhoneVerified: true }, tone: 'green' },
        { label: 'Demote To Host', payload: { role: 'host' }, tone: 'amber' },
        { label: 'Demote To Driver', payload: { role: 'user' }, tone: 'red' },
      ]}
    />
  )
}
