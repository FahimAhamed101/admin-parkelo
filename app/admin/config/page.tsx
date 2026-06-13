import { SimpleSectionPage } from '@/components/admin/simple-section-page'

export default function ConfigPage() {
  return (
    <SimpleSectionPage
      title="Settings"
      subtitle="Platform configuration, payment settings, and defaults."
      primaryLabel="Commission"
      primaryValue="12%"
      secondaryLabel="Currency"
      secondaryValue="RD$"
      rows={[
        ['Platform Name', 'Admin', 'Parkealo', 'Edit'],
        ['Default Currency', 'Finance', 'RD$', 'Edit'],
        ['Language', 'Admin', 'English', 'Edit'],
        ['Minimum booking time', 'Operations', '30 minutes', 'Edit'],
      ]}
    />
  )
}
