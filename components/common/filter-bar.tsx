'use client'

import { Search, Filter } from 'lucide-react'

interface FilterBarProps {
  searchValue?: string
  onSearchChange?: (value: string) => void
  filters?: {
    label: string
    value: string
    onChange: (value: string) => void
    options: { label: string; value: string }[]
  }[]
  onExport?: () => void
  placeholder?: string
}

export function FilterBar({
  searchValue = '',
  onSearchChange,
  filters = [],
  onExport,
  placeholder = 'Search...',
}: FilterBarProps) {
  return (
    <div className="rounded-[10px] border border-[#E2E8F0] bg-white p-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 items-center gap-2 rounded-[7px] border border-[#E2E8F0] bg-[#F3F6FA] px-3 py-2">
          <Search className="h-4 w-4 text-[#6B7A99]" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder={placeholder}
            className="flex-1 border-0 bg-transparent text-[12px] text-[#1E2A3A] outline-none placeholder:text-[#6B7A99]"
          />
        </div>

        <div className="flex items-center gap-2">
          {filters.length > 0 && (
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-[#6B7A99]" />
              {filters.map((filter) => (
                <select
                  key={filter.label}
                  value={filter.value}
                  onChange={(e) => filter.onChange(e.target.value)}
                  className="rounded-[7px] border border-[#E2E8F0] bg-white px-3 py-2 text-[12px] font-semibold text-[#6B7A99] outline-none transition hover:border-[#C5D8F8] focus:border-[#1A56C4] focus:ring-2 focus:ring-[#1A56C4]/10"
                >
                  <option value="">{filter.label}</option>
                  {filter.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ))}
            </div>
          )}

          {onExport && (
            <button
              onClick={onExport}
              className="rounded-[7px] border border-[#C5D8F8] bg-white px-4 py-2 text-[12px] font-semibold text-[#1A56C4] transition hover:bg-[#E8F0FB]"
            >
              Export
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
