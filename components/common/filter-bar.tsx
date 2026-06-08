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
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex-1 flex items-center gap-2">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder={placeholder}
            className="flex-1 bg-transparent border-0 outline-none text-sm text-gray-900 placeholder-gray-500"
          />
        </div>

        <div className="flex items-center gap-2">
          {filters.length > 0 && (
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              {filters.map((filter) => (
                <select
                  key={filter.label}
                  value={filter.value}
                  onChange={(e) => filter.onChange(e.target.value)}
                  className="text-sm px-3 py-1 rounded border border-gray-200 bg-white hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              className="text-sm px-4 py-2 rounded border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 font-medium transition"
            >
              Export
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
