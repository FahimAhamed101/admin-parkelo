import { SimpleSectionPage } from '@/components/admin/simple-section-page'

export default function LogsPage() {
  return (
    <SimpleSectionPage
      title="System Logs"
      subtitle="Server events, audit logs, admin actions, and platform diagnostics."
      primaryLabel="Events Today"
      primaryValue="12.4K"
      secondaryLabel="Errors"
      secondaryValue={11}
      rows={[
        ['Admin login', 'Audit', 'Success', 'View'],
        ['Payment webhook retry', 'Payments', 'Warning', 'Inspect'],
        ['Export generated', 'Admin', 'Success', 'Download'],
        ['API latency alert', 'Platform', 'Monitoring', 'Open'],
      ]}
    />
  )
}
