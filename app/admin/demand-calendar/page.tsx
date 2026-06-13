import { SimpleSectionPage } from '@/components/admin/simple-section-page'

export default function DemandCalendarPage() {
  return (
    <SimpleSectionPage
      title="Availability Calendar"
      subtitle="Space availability, demand peaks, and upcoming calendar pressure."
      primaryLabel="Peak Days"
      primaryValue={5}
      secondaryLabel="Available Spaces"
      secondaryValue="2,106"
      rows={[
        ['Today 12:00-14:00', 'Operations', 'Peak', 'View'],
        ['Friday evening', 'Operations', 'High Demand', 'Plan'],
        ['Weekend events', 'Events', 'Open', 'Boost'],
        ['Monthly permits', 'Hosts', 'Renewal', 'Review'],
      ]}
    />
  )
}
