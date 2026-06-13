import { SimpleSectionPage } from '@/components/admin/simple-section-page'

export default function ReferralsPage() {
  return (
    <SimpleSectionPage
      title="Referrals"
      subtitle="Referral program management, rewards, and conversion tracking."
      primaryLabel="Referrals"
      primaryValue={184}
      secondaryLabel="Converted"
      secondaryValue="22%"
      rows={[
        ['Driver referral reward', 'Growth', 'Active', 'View'],
        ['Host referral reward', 'Growth', 'Active', 'View'],
        ['Expired reward batch', 'Finance', 'Review', 'Open'],
        ['Campaign conversion', 'Growth', 'Tracking', 'Export'],
      ]}
    />
  )
}
