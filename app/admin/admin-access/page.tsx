import { SimpleSectionPage } from '@/components/admin/simple-section-page'

export default function AdminAccessPage() {
  return (
    <SimpleSectionPage
      title="Admin Access"
      subtitle="Admin users, roles, permissions, and invitations."
      primaryLabel="Admins"
      primaryValue={8}
      secondaryLabel="Invites"
      secondaryValue={2}
      rows={[
        ['Operations Admin', 'Role', 'Active', 'Edit'],
        ['Finance Admin', 'Role', 'Active', 'Edit'],
        ['Support Admin', 'Role', 'Active', 'Edit'],
        ['Pending invite', 'Access', 'Pending', 'Resend'],
      ]}
    />
  )
}
