import { SimpleSectionPage } from '@/components/admin/simple-section-page'

export default function NoResultPage() {
  return (
    <SimpleSectionPage
      title="No Result"
      subtitle="Searches without matching parking results and expansion signals."
      primaryLabel="No Result Searches"
      primaryValue={18}
      secondaryLabel="Recruit Targets"
      secondaryValue={6}
      rows={[
        ['Serralles evening search', 'Expansion', 'High Demand', 'Recruit'],
        ['Gazcue monthly search', 'Expansion', 'Open', 'Add Zone'],
        ['Lincoln weekend search', 'Expansion', 'Rising', 'Review'],
        ['Bella Vista EV search', 'Expansion', 'Opportunity', 'Campaign'],
      ]}
    />
  )
}
