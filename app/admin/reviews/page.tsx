import { SimpleSectionPage } from '@/components/admin/simple-section-page'

export default function ReviewsPage() {
  return (
    <SimpleSectionPage
      title="Ratings"
      subtitle="Driver and host ratings, review flags, and quality signals."
      primaryLabel="Average Rating"
      primaryValue="4.72"
      secondaryLabel="Flagged Reviews"
      secondaryValue={9}
      rows={[
        ['Low space rating', 'Quality', 'Review', 'Open'],
        ['Driver feedback trend', 'Support', 'Positive', 'View'],
        ['Host response review', 'Hosts', 'Needs Action', 'Message'],
        ['Dispute-linked rating', 'Trust', 'Flagged', 'Investigate'],
      ]}
    />
  )
}
