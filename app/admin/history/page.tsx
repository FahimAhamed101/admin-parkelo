import { SimpleSectionPage } from '@/components/admin/simple-section-page'

export default function HistoryPage() {
  return (
    <SimpleSectionPage
      title="Reservation History"
      subtitle="Full history of completed, cancelled, and disputed reservations."
      primaryLabel="Completed"
      primaryValue="1,284"
      secondaryLabel="Export Ready"
      secondaryValue="CSV"
      rows={[
        ['Reservation #4821', 'Luis M.', 'Completed', 'View'],
        ['Reservation #4819', 'Pedro J.', 'Completed', 'View'],
        ['Reservation #4812', 'Ana R.', 'Cancelled', 'Review'],
        ['Reservation #4808', 'Maria G.', 'Disputed', 'Open'],
      ]}
    />
  )
}
