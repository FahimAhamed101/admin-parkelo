'use client'

import { TrendingUp, TrendingDown } from 'lucide-react'

interface StatCardProps {
  label: string
  value: string | number
  unit?: string
  trend?: number
  icon?: React.ReactNode
  className?: string
  isLoading?: boolean
  tone?: 'blue' | 'emerald' | 'amber' | 'rose' | 'slate'
}

const toneStyles: Record<NonNullable<StatCardProps['tone']>, { icon: string; accent: string }> = {
  blue: { icon: 'text-[#1A56C4]', accent: 'bg-[#1A56C4]' },
  emerald: { icon: 'text-[#13855A]', accent: 'bg-[#19A96A]' },
  amber: { icon: 'text-[#B45309]', accent: 'bg-[#F59E0B]' },
  rose: { icon: 'text-[#E83030]', accent: 'bg-[#E83030]' },
  slate: { icon: 'text-[#6B7A99]', accent: 'bg-[#1A56C4]' },
}

export function StatCard({
  label,
  value,
  unit,
  trend,
  icon,
  className = '',
  isLoading = false,
  tone = 'blue',
}: StatCardProps) {
  const trendIsPositive = trend !== undefined && trend > 0
  const palette = toneStyles[tone]

  return (
    <div className={`group relative overflow-hidden rounded-[10px] border border-[#E2E8F0] bg-white px-[17px] py-[15px] transition hover:-translate-y-0.5 hover:border-[#C5D8F8] hover:shadow-[0_4px_18px_rgba(26,86,196,0.11)] ${className}`}>
      <div className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition group-hover:scale-x-100 ${palette.accent}`} />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#6B7A99]">{label}</p>
          <div className="mt-[7px] flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <p className="text-[23px] font-extrabold leading-none tracking-[-0.02em] text-[#1E2A3A]">
              {isLoading ? '-' : value}
            </p>
            {unit && <span className="text-[11px] font-medium text-[#6B7A99]">{unit}</span>}
          </div>

          {trend !== undefined && (
            <div
              className={`mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                trendIsPositive ? 'bg-[#E6F7F0] text-[#13855A]' : 'bg-[#FEE8E8] text-[#E83030]'
              }`}
            >
              {trendIsPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              <span>{Math.abs(trend)}% vs last period</span>
            </div>
          )}
        </div>

        {icon && (
          <div className={`absolute right-[11px] top-[11px] flex h-7 w-7 items-center justify-center opacity-25 ${palette.icon}`}>
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}
