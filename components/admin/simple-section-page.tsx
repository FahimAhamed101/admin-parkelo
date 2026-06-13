'use client'

import { useMemo, useState } from 'react'
import { AdminLayoutWrapper } from './layout-wrapper'
import { StatCard } from '@/components/common/stat-card'
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  Download,
  Filter,
  Search,
  SlidersHorizontal,
} from 'lucide-react'

interface SimpleSectionPageProps {
  title: string
  subtitle: string
  primaryLabel: string
  primaryValue: string | number
  secondaryLabel: string
  secondaryValue: string | number
  rows: Array<[string, string, string, string]>
}

const statusTone = (status: string) => {
  const normalized = status.toLowerCase()
  if (normalized.includes('open') || normalized.includes('failed') || normalized.includes('high')) {
    return 'bg-[#FEE8E8] text-[#E83030] border-[#F8CACA]'
  }
  if (
    normalized.includes('pending') ||
    normalized.includes('review') ||
    normalized.includes('draft') ||
    normalized.includes('warning')
  ) {
    return 'bg-[#FFF3D6] text-[#B45309] border-[#F5D992]'
  }
  if (
    normalized.includes('ready') ||
    normalized.includes('success') ||
    normalized.includes('paid') ||
    normalized.includes('active')
  ) {
    return 'bg-[#E6F7F0] text-[#13855A] border-[#BFEBD7]'
  }
  return 'bg-[#E8F0FB] text-[#1240A0] border-[#C5D8F8]'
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
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')

  const statuses = useMemo(
    () => Array.from(new Set(rows.map((row) => row[2]))).sort(),
    [rows]
  )

  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase()
    return rows.filter(([item, owner, rowStatus, action]) => {
      const matchesSearch =
        !query ||
        item.toLowerCase().includes(query) ||
        owner.toLowerCase().includes(query) ||
        rowStatus.toLowerCase().includes(query) ||
        action.toLowerCase().includes(query)
      const matchesStatus = !status || rowStatus === status
      return matchesSearch && matchesStatus
    })
  }, [rows, search, status])

  const activeCount = rows.filter(([,, rowStatus]) => !/success|paid|ready/i.test(rowStatus)).length
  const completion = Math.max(42, Math.min(96, 100 - activeCount * 9))
  const queueWidth = Math.max(18, Math.min(100, (filteredRows.length / Math.max(rows.length, 1)) * 100))

  return (
    <AdminLayoutWrapper title={title}>
      <div className="space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-[#1E2A3A]">{title}</h1>
            <p className="mt-1 text-[12px] text-[#6B7A99]">{subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="inline-flex items-center gap-2 rounded-[7px] border border-[#C5D8F8] bg-white px-3 py-2 text-[12px] font-semibold text-[#1A56C4] transition hover:bg-[#E8F0FB]">
              <Download className="h-4 w-4" />
              Export
            </button>
            <button className="inline-flex items-center gap-2 rounded-[7px] bg-[#1A56C4] px-3 py-2 text-[12px] font-semibold text-white transition hover:bg-[#1240A0]">
              <SlidersHorizontal className="h-4 w-4" />
              Manage
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          <StatCard label={primaryLabel} value={primaryValue} icon={<Activity className="h-6 w-6" />} />
          <StatCard label={secondaryLabel} value={secondaryValue} tone="emerald" icon={<CheckCircle2 className="h-6 w-6" />} />
          <StatCard label="Open Items" value={activeCount} tone="amber" icon={<AlertCircle className="h-6 w-6" />} />
          <StatCard label="Health" value={`${completion}%`} tone="blue" icon={<BarChart3 className="h-6 w-6" />} />
        </div>

        <div className="rounded-[10px] border border-[#E2E8F0] bg-white p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-[7px] border border-[#E2E8F0] bg-[#F3F6FA] px-3 py-2">
              <Search className="h-4 w-4 shrink-0 text-[#6B7A99]" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={`Search ${title.toLowerCase()}...`}
                className="min-w-0 flex-1 border-0 bg-transparent text-[12px] text-[#1E2A3A] outline-none placeholder:text-[#6B7A99]"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-[#6B7A99]" />
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="rounded-[7px] border border-[#E2E8F0] bg-white px-3 py-2 text-[12px] font-semibold text-[#6B7A99] outline-none transition hover:border-[#C5D8F8] focus:border-[#1A56C4] focus:ring-2 focus:ring-[#1A56C4]/10"
              >
                <option value="">All statuses</option>
                {statuses.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.8fr)]">
          <div className="overflow-hidden rounded-[10px] border border-[#E2E8F0] bg-white">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] px-4 py-3">
              <div>
                <h2 className="text-[13px] font-bold text-[#1E2A3A]">Operational Queue</h2>
                <p className="text-[11px] text-[#6B7A99]">{filteredRows.length} visible items</p>
              </div>
              <span className="rounded-full border border-[#C5D8F8] bg-[#E8F0FB] px-2 py-1 text-[10px] font-bold text-[#1240A0]">
                Live
              </span>
            </div>

            <div className="overflow-x-auto">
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
                  {filteredRows.map(([item, owner, rowStatus, action]) => (
                    <tr key={`${item}-${owner}`}>
                      <td>
                        <div className="font-semibold text-[#1E2A3A]">{item}</div>
                        <div className="mt-0.5 text-[10px] text-[#6B7A99]">Updated in the current admin cycle</div>
                      </td>
                      <td>{owner}</td>
                      <td>
                        <span className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold ${statusTone(rowStatus)}`}>
                          {rowStatus}
                        </span>
                      </td>
                      <td>
                        <button className="inline-flex items-center gap-1 rounded-[7px] border border-[#C5D8F8] px-3 py-1.5 text-[11px] font-semibold text-[#1A56C4] transition hover:bg-[#E8F0FB]">
                          {action}
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[10px] border border-[#E2E8F0] bg-white p-4">
              <h2 className="text-[13px] font-bold text-[#1E2A3A]">Queue Health</h2>
              <p className="mt-1 text-[11px] text-[#6B7A99]">Current workload coverage and response focus.</p>
              <div className="mt-4 space-y-3">
                <div>
                  <div className="mb-1 flex justify-between text-[11px] font-semibold text-[#6B7A99]">
                    <span>Visible workload</span>
                    <span>{Math.round(queueWidth)}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#E8F0FB]">
                    <div className="h-full rounded-full bg-[#1A56C4]" style={{ width: `${queueWidth}%` }} />
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-[11px] font-semibold text-[#6B7A99]">
                    <span>Completion</span>
                    <span>{completion}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#E6F7F0]">
                    <div className="h-full rounded-full bg-[#19A96A]" style={{ width: `${completion}%` }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[10px] border border-[#E2E8F0] bg-white p-4">
              <h2 className="text-[13px] font-bold text-[#1E2A3A]">Priority Actions</h2>
              <div className="mt-3 space-y-2">
                {rows.slice(0, 3).map(([item, owner, rowStatus]) => (
                  <div key={`${item}-${owner}-action`} className="rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFD] p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[12px] font-bold text-[#1E2A3A]">{item}</p>
                      <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${statusTone(rowStatus)}`}>
                        {rowStatus}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#6B7A99]">Owner: {owner}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[10px] border border-[#E2E8F0] bg-white p-4">
              <h2 className="text-[13px] font-bold text-[#1E2A3A]">Recent Activity</h2>
              <div className="mt-3 space-y-3">
                {rows.slice(0, 3).map(([item, owner], index) => (
                  <div key={`${item}-${index}-activity`} className="flex gap-3">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E8F0FB] text-[#1A56C4]">
                      <Clock3 className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-[12px] font-semibold text-[#1E2A3A]">{item}</p>
                      <p className="text-[11px] text-[#6B7A99]">{owner} updated this item {index + 1}h ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayoutWrapper>
  )
}
