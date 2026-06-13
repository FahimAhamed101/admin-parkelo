import { SimpleSectionPage } from '@/components/admin/simple-section-page'

export default function OvertimePage() {
  return (
    <SimpleSectionPage
      title="Overtime"
      subtitle="Real-time overtime monitoring and charge controls."
      primaryLabel="Currently in OT"
      primaryValue={4}
      secondaryLabel="OT Revenue"
      secondaryValue="RD$3,840"
      rows={[
        ['Booking #4818', 'Maria G.', '3h 22m', 'Force Exit'],
        ['Booking #4811', 'Roberto K.', '2h 45m', 'Force Exit'],
        ['Booking #4808', 'Sandra L.', '1h 58m', 'Charge'],
        ['Booking #4802', 'Diego F.', '5h 12m', 'Escalate'],
      ]}
    />
  )
}
