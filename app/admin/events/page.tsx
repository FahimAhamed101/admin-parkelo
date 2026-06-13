import { SimpleSectionPage } from '@/components/admin/simple-section-page'

export default function EventsPage() {
  return (
    <SimpleSectionPage
      title="Events / Promos"
      subtitle="Promotional events, demand boosts, and campaign scheduling."
      primaryLabel="Active Promos"
      primaryValue={3}
      secondaryLabel="Upcoming Events"
      secondaryValue={5}
      rows={[
        ['Weekend demand boost', 'Growth', 'Scheduled', 'Edit'],
        ['Concert parking promo', 'Events', 'Active', 'View'],
        ['Host acquisition campaign', 'Growth', 'Draft', 'Launch'],
        ['Holiday pricing event', 'Pricing', 'Review', 'Open'],
      ]}
    />
  )
}
