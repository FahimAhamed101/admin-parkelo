import { SimpleSectionPage } from '@/components/admin/simple-section-page'

export default function TaxPage() {
  return (
    <SimpleSectionPage
      title="Tax / ITBIS"
      subtitle="DGII tax reporting, receipts, and compliance exports."
      primaryLabel="ITBIS Pending"
      primaryValue="RD$78,400"
      secondaryLabel="Receipts Issued"
      secondaryValue={218}
      rows={[
        ['Daily tax batch', 'DGII', 'Pending', 'Export'],
        ['e-CF receipt run', 'Tax', 'Ready', 'Generate'],
        ['Voided receipt review', 'Tax', 'Review', 'Open'],
        ['Monthly closing', 'Finance', 'Draft', 'View'],
      ]}
    />
  )
}
