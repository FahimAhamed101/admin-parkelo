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
  blue: { icon: 'bg-blue-50 text-blue-600 ring-blue-100', accent: 'from-blue-500 to-cyan-500' },
  emerald: { icon: 'bg-emerald-50 text-emerald-600 ring-emerald-100', accent: 'from-emerald-500 to-teal-500' },
  amber: { icon: 'bg-amber-50 text-amber-600 ring-amber-100', accent: 'from-amber-500 to-orange-500' },
  rose: { icon: 'bg-rose-50 text-rose-600 ring-rose-100', accent: 'from-rose-500 to-pink-500' },
  slate: { icon: 'bg-slate-50 text-slate-700 ring-slate-200', accent: 'from-slate-600 to-slate-800' },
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
    <div className={`group relative overflow-hidden rounded-lg border border-slate-200 bg-white p-5 shadow-sm ${className}`}>
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${palette.accent}`} />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{label}</p>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <p className="text-2xl font-semibold tracking-tight text-slate-950">
              {isLoading ? '-' : value}
            </p>
            {unit && <span className="text-sm font-medium text-slate-500">{unit}</span>}
          </div>

          {trend !== undefined && (
            <div
              className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                trendIsPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              }`}
            >
              {trendIsPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
              <span>{Math.abs(trend)}% vs last period</span>
            </div>
          )}
        </div>

        {icon && (
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ring-1 ${palette.icon}`}>
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}
