import { SimpleSectionPage } from '@/components/admin/simple-section-page'

export default function AlertsPage() {
  return (
    <SimpleSectionPage
      title="Active Alerts"
      subtitle="System alert management and resolution."
      primaryLabel="High Priority"
      primaryValue={3}
      secondaryLabel="Resolved Today"
      secondaryValue={7}
      rows={[
        ['Failed payment batch', 'Payments', 'Open', 'Resolve'],
        ['Active dispute #8821', 'Support', 'Open', 'View'],
        ['Overtime above threshold', 'Operations', 'Active', 'Review'],
        ['Support response SLA', 'Support', 'Pending', 'Assign'],
      ]}
    />
  )
}
