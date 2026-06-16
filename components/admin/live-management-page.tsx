'use client'

import { useEffect, useMemo, useState } from 'react'
import { RefreshCw, Search } from 'lucide-react'
import { AdminLayoutWrapper } from './layout-wrapper'

type Column = {
  key: string
  label: string
  render?: (row: Record<string, any>) => React.ReactNode
}

type Action = {
  label: string
  payload: Record<string, unknown>
  tone?: 'blue' | 'green' | 'red' | 'amber'
}

type LiveManagementPageProps = {
  title: string
  subtitle: string
  searchPlaceholder?: string
  filterLabel?: string
  filterOptions?: { label: string; value: string }[]
  load: (search: string, filter: string) => Promise<{ total: number; rows: Record<string, any>[] }>
  update?: (id: string, payload: Record<string, unknown>) => Promise<unknown>
  columns: Column[]
  actions?: (row: Record<string, any>) => Action[]
  rowTitle: (row: Record<string, any>) => string
  rowMeta: (row: Record<string, any>) => string
}

export function LiveManagementPage({
  title,
  subtitle,
  searchPlaceholder = 'Search records...',
  filterLabel = 'Filter',
  filterOptions = [],
  load,
  update,
  columns,
  actions,
  rowTitle,
  rowMeta,
}: LiveManagementPageProps) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('')
  const [rows, setRows] = useState<Record<string, any>[]>([])
  const [selectedId, setSelectedId] = useState('')
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')

  const selected = useMemo(() => rows.find((row) => row.id === selectedId) || rows[0] || null, [rows, selectedId])

  async function refresh() {
    setLoading(true)
    setError('')
    try {
      const response = await load(search, filter)
      setRows(response.rows)
      if (!selectedId && response.rows[0]?.id) setSelectedId(response.rows[0].id)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load records')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const handle = window.setTimeout(refresh, 250)
    return () => window.clearTimeout(handle)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, filter])

  async function runAction(row: Record<string, any>, action: Action) {
    if (!update) return
    setBusy(`${row.id}:${action.label}`)
    setError('')
    try {
      await update(row.id, action.payload)
      await refresh()
      setSelectedId(row.id)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Action failed')
    } finally {
      setBusy('')
    }
  }

  return (
    <AdminLayoutWrapper title={title}>
      <section className="rounded-[8px] border border-[#E2E8F0] bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#1A56C4]">Live backend module</p>
            <h1 className="mt-1 text-2xl font-black text-[#1E2A3A]">{title}</h1>
            <p className="mt-1 text-sm text-[#6B7A99]">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={refresh}
            className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#C5D8F8] bg-[#E8F0FB] px-4 py-2.5 text-sm font-black text-[#1A56C4]"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-[1fr_220px]">
        <label className="flex items-center gap-2 rounded-[8px] border border-[#C5D8F8] bg-white px-3 py-2.5">
          <Search className="h-4 w-4 text-[#1A56C4]" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-[#1E2A3A] outline-none placeholder:text-[#6B7A99]"
            placeholder={searchPlaceholder}
          />
        </label>
        <label className="block">
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="h-full w-full rounded-[8px] border border-[#C5D8F8] bg-white px-3 py-2.5 text-sm font-black text-[#1A56C4] outline-none"
          >
            <option value="">{filterLabel}: All</option>
            {filterOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </section>

      {error ? <div className="rounded-[8px] border border-rose-200 bg-rose-50 p-4 text-sm font-bold text-rose-700">{error}</div> : null}

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_380px]">
        <div className="overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
            <h2 className="text-lg font-black text-[#1E2A3A]">Records</h2>
            <span className="rounded-full bg-[#E8F0FB] px-3 py-1 text-xs font-black text-[#1A56C4]">{rows.length} loaded</span>
          </div>
          {loading ? (
            <div className="p-8 text-center text-sm font-bold text-[#6B7A99]">Loading records...</div>
          ) : rows.length === 0 ? (
            <div className="p-8 text-center text-sm font-bold text-[#6B7A99]">No records found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead className="bg-[#F3F6FA] text-xs uppercase text-[#6B7A99]">
                  <tr>
                    {columns.map((column) => (
                      <th key={column.key} className="px-5 py-3 font-black">
                        {column.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {rows.map((row) => (
                    <tr
                      key={row.id}
                      onClick={() => setSelectedId(row.id)}
                      className={`cursor-pointer hover:bg-[#E8F0FB]/45 ${selected?.id === row.id ? 'bg-[#E8F0FB]' : ''}`}
                    >
                      {columns.map((column) => (
                        <td key={column.key} className="px-5 py-4 text-sm font-semibold text-[#1E2A3A]">
                          {column.render ? column.render(row) : String(row[column.key] ?? '')}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <aside className="rounded-[8px] border border-[#E2E8F0] bg-white p-5 shadow-sm">
          {selected ? (
            <>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[#1A56C4]">Selected record</p>
              <h2 className="mt-2 text-xl font-black text-[#1E2A3A]">{rowTitle(selected)}</h2>
              <p className="mt-1 text-sm font-semibold text-[#6B7A99]">{rowMeta(selected)}</p>
              <div className="mt-5 space-y-2 rounded-[8px] bg-[#F3F6FA] p-4 text-xs font-semibold text-[#58709A]">
                {Object.entries(selected).slice(0, 12).map(([key, value]) => (
                  <div key={key} className="flex justify-between gap-3">
                    <span className="capitalize">{key.replaceAll('_', ' ')}</span>
                    <span className="max-w-[180px] truncate text-right text-[#1E2A3A]">{formatValue(value)}</span>
                  </div>
                ))}
              </div>
              {actions && update ? (
                <div className="mt-5 grid gap-2">
                  {actions(selected).map((action) => (
                    <button
                      key={action.label}
                      type="button"
                      disabled={busy === `${selected.id}:${action.label}`}
                      onClick={() => runAction(selected, action)}
                      className={`rounded-[8px] px-4 py-2.5 text-sm font-black text-white ${buttonColor(action.tone)}`}
                    >
                      {busy === `${selected.id}:${action.label}` ? 'Saving...' : action.label}
                    </button>
                  ))}
                </div>
              ) : null}
            </>
          ) : (
            <div className="text-sm font-bold text-[#6B7A99]">Select a record to manage it.</div>
          )}
        </aside>
      </section>
    </AdminLayoutWrapper>
  )
}

export function StatusBadge({ value }: { value: string }) {
  return (
    <span className="inline-flex rounded-full bg-[#E8F0FB] px-2.5 py-1 text-[11px] font-black capitalize text-[#1A56C4]">
      {String(value || 'unknown').replaceAll('_', ' ')}
    </span>
  )
}

function formatValue(value: unknown) {
  if (value === null || value === undefined) return ''
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}

function buttonColor(tone: Action['tone'] = 'blue') {
  return {
    blue: 'bg-[#1A56C4] hover:bg-[#1240A0]',
    green: 'bg-[#19A96A] hover:bg-[#13855A]',
    red: 'bg-[#E83030] hover:bg-[#B91C1C]',
    amber: 'bg-[#F59E0B] hover:bg-[#B88700]',
  }[tone]
}
