import { AdminLayoutWrapper } from './layout-wrapper'
import { StatCard } from '@/components/common/stat-card'
import { Activity, AlertCircle, BarChart3, CheckCircle2 } from 'lucide-react'

interface SimpleSectionPageProps {
  title: string
  subtitle: string
  primaryLabel: string
  primaryValue: string | number
  secondaryLabel: string
  secondaryValue: string | number
  rows: Array<[string, string, string, string]>
}

export function SimpleSectionPage({
  title,
  subtitle,
  primaryLabel,
  primaryValue,
  secondaryLabel,
  secondaryValue,
  rows,
}: SimpleSectionPageProps) {
  return (
    <AdminLayoutWrapper title={title}>
      <div className="space-y-4">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[#1E2A3A]">{title}</h1>
          <p className="mt-1 text-[12px] text-[#6B7A99]">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          <StatCard label={primaryLabel} value={primaryValue} icon={<Activity className="h-6 w-6" />} />
          <StatCard label={secondaryLabel} value={secondaryValue} tone="emerald" icon={<CheckCircle2 className="h-6 w-6" />} />
          <StatCard label="Open Items" value={rows.length} tone="amber" icon={<AlertCircle className="h-6 w-6" />} />
          <StatCard label="Health" value="98%" tone="blue" icon={<BarChart3 className="h-6 w-6" />} />
        </div>

        <div className="overflow-hidden rounded-[10px] border border-[#E2E8F0] bg-white">
          <table className="w-full min-w-[720px]">
            <thead>
              <tr>
                <th>Item</th>
                <th>Owner</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([item, owner, status, action]) => (
                <tr key={`${item}-${owner}`}>
                  <td className="font-semibold text-[#1E2A3A]">{item}</td>
                  <td>{owner}</td>
                  <td>
                    <span className="inline-flex rounded-full bg-[#E8F0FB] px-2 py-0.5 text-[10px] font-bold text-[#1240A0]">
                      {status}
                    </span>
                  </td>
                  <td>
                    <button className="rounded-[7px] border border-[#C5D8F8] px-3 py-1.5 text-[11px] font-semibold text-[#1A56C4] hover:bg-[#E8F0FB]">
                      {action}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayoutWrapper>
  )
}
