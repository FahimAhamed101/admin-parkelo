import { SimpleSectionPage } from '@/components/admin/simple-section-page'

export default function PayoutsPage() {
  return (
    <SimpleSectionPage
      title="Host Payouts"
      subtitle="Host payout management and transfer monitoring."
      primaryLabel="Pending Payouts"
      primaryValue="RD$142K"
      secondaryLabel="Paid Today"
      secondaryValue="RD$58K"
      rows={[
        ['Carlos P.', 'Finance', 'Pending', 'Process'],
        ['Rosa M.', 'Finance', 'Ready', 'Pay'],
        ['Ana T.', 'Finance', 'Review', 'Hold'],
        ['Jorge F.', 'Finance', 'Failed', 'Retry'],
      ]}
    />
  )
}
