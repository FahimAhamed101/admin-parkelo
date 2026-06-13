import { SimpleSectionPage } from '@/components/admin/simple-section-page'

export default function GeographicDataPage() {
  return (
    <SimpleSectionPage
      title="Geo Heatmap"
      subtitle="Geographic demand, occupancy, and supply coverage."
      primaryLabel="Tracked Zones"
      primaryValue={12}
      secondaryLabel="Coverage"
      secondaryValue="74%"
      rows={[
        ['Piantini', 'Operations', 'High Occupancy', 'View'],
        ['Naco', 'Operations', 'High Demand', 'View'],
        ['Zona Colonial', 'Operations', 'Balanced', 'View'],
        ['Bella Vista', 'Operations', 'Growth', 'View'],
      ]}
    />
  )
}
