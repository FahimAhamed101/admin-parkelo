'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  itemsPerPage?: number
  totalItems?: number
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  itemsPerPage = 10,
  totalItems,
}: PaginationProps) {
  const getPageNumbers = (): Array<number | '...'> => {
    const delta = 2
    const range: number[] = []
    const rangeWithDots: Array<number | '...'> = []
    let l: number | undefined

    for (let i = 1; i <= totalPages; i++) {
      if (i == 1 || i == totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
        range.push(i)
      }
    }

    range.forEach((i) => {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1)
        } else if (i - l !== 1) {
          rangeWithDots.push('...')
        }
      }
      rangeWithDots.push(i)
      l = i
    })

    return rangeWithDots
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[#E2E8F0] bg-white px-4 py-3">
      {totalItems !== undefined && (
        <p className="text-[12px] font-medium text-[#6B7A99]">
          Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
          {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} items
        </p>
      )}

      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="rounded-[7px] border border-[#E2E8F0] p-2 text-[#6B7A99] transition hover:bg-[#E8F0FB] hover:text-[#1A56C4] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {getPageNumbers().map((page, idx) => (
          <div key={idx}>
            {page === '...' ? (
              <span className="px-2 py-2">...</span>
            ) : (
              <button
                onClick={() => onPageChange(page as number)}
                className={`rounded-[7px] px-3 py-2 text-[12px] font-bold transition ${
                  currentPage === page
                    ? 'bg-[#1A56C4] text-white'
                    : 'text-[#6B7A99] hover:bg-[#E8F0FB] hover:text-[#1A56C4]'
                }`}
              >
                {page}
              </button>
            )}
          </div>
        ))}

        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="rounded-[7px] border border-[#E2E8F0] p-2 text-[#6B7A99] transition hover:bg-[#E8F0FB] hover:text-[#1A56C4] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
