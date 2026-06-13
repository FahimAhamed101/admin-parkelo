'use client'

import { useMemo, useState } from 'react'
import { AdminLayoutWrapper } from '@/components/admin/layout-wrapper'
import { CalendarDays, ChevronLeft, ChevronRight, Flame, LineChart, Timer, WalletCards } from 'lucide-react'

type DemandDay = {
  day: number
  occupancy: number
  reservations: number
  event?: string
  today?: boolean
}

const days: DemandDay[] = [
  { day: 1, occupancy: 55, reservations: 66 },
  { day: 2, occupancy: 48, reservations: 58 },
  { day: 3, occupancy: 61, reservations: 73 },
  { day: 4, occupancy: 58, reservations: 70, today: true },
  { day: 5, occupancy: 80, reservations: 96 },
  { day: 6, occupancy: 99, reservations: 119, event: 'National Party' },
  { day: 7, occupancy: 84, reservations: 101 },
  { day: 8, occupancy: 53, reservations: 64 },
  { day: 9, occupancy: 47, reservations: 56 },
  { day: 10, occupancy: 63, reservations: 76 },
  { day: 11, occupancy: 59, reservations: 71 },
  { day: 12, occupancy: 82, reservations: 98 },
  { day: 13, occupancy: 99, reservations: 119, event: 'Ozuna Concert' },
  { day: 14, occupancy: 82, reservations: 98 },
  { day: 15, occupancy: 51, reservations: 61 },
  { day: 16, occupancy: 44, reservations: 53 },
  { day: 17, occupancy: 66, reservations: 79 },
  { day: 18, occupancy: 62, reservations: 74 },
  { day: 19, occupancy: 85, reservations: 102 },
  { day: 20, occupancy: 99, reservations: 119, event: 'Cattle Fair' },
  { day: 21, occupancy: 99, reservations: 119, event: 'Cattle Fair' },
  { day: 22, occupancy: 56, reservations: 67 },
  { day: 23, occupancy: 49, reservations: 59 },
  { day: 24, occupancy: 68, reservations: 82 },
  { day: 25, occupancy: 64, reservations: 77 },
  { day: 26, occupancy: 87, reservations: 104 },
  { day: 27, occupancy: 99, reservations: 119 },
  { day: 28, occupancy: 99, reservations: 119, event: 'Cup Match' },
  { day: 29, occupancy: 60, reservations: 72 },
  { day: 30, occupancy: 46, reservations: 55 },
]

const weekDays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

function getDemandStyle(day: DemandDay) {
  if (day.event) {
    return 'border-[#1A56C4] bg-[#2D6DD8] text-white'
  }

  if (day.occupancy >= 81) {
    return 'border-[#FF6B6B] bg-[#FF9B9F] text-[#7F1D1D]'
  }

  if (day.occupancy >= 61) {
    return 'border-[#FF8A3D] bg-[#FFD4A3] text-[#7C2D12]'
  }

  if (day.occupancy >= 31) {
    return 'border-[#FACC15] bg-[#FFF8BC] text-[#713F12]'
  }

  return 'border-[#BAE6FD] bg-[#E0F2FE] text-[#075985]'
}

function StatTile({
  label,
  value,
  icon,
}: {
  label: string
  value: string
  icon: React.ReactNode
}) {
  return (
    <div className="relative overflow-hidden rounded-[10px] border border-[#E2E8F0] bg-white px-4 py-3">
      <div className="text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#6B7A99]">{label}</div>
      <div className="mt-2 text-[18px] font-extrabold leading-none text-[#061B3A]">{value}</div>
      <div className="absolute right-4 top-4 opacity-20">{icon}</div>
    </div>
  )
}

export default function DemandCalendarPage() {
  const [zone, setZone] = useState('all')

  const calendarCells = useMemo(() => {
    const blanks = Array.from({ length: 1 }, (_, index) => ({ type: 'blank' as const, id: `blank-${index}` }))
    return [...blanks, ...days.map((day) => ({ type: 'day' as const, id: `day-${day.day}`, day }))]
  }, [])

  return (
    <AdminLayoutWrapper title="Demand Calendar">
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-[#1A56C4]" />
              <h1 className="text-xl font-extrabold tracking-tight text-[#061B3A]">Demand Calendar</h1>
            </div>
            <p className="mt-1 text-[12px] text-[#6B7A99]">Busiest days by zone. Select a day to review detail.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={zone}
              onChange={(event) => setZone(event.target.value)}
              className="h-[31px] rounded-[7px] border border-[#E2E8F0] bg-white px-3 text-[12px] font-semibold text-[#1E2A3A] outline-none"
            >
              <option value="all">All zones</option>
              <option value="piantini">Piantini</option>
              <option value="naco">Naco</option>
              <option value="colonial">Zona Colonial</option>
            </select>
            <button className="inline-flex h-[31px] items-center gap-1 rounded-[7px] border border-[#C5D8F8] px-3 text-[12px] font-semibold text-[#1A56C4] hover:bg-[#E8F0FB]">
              <ChevronLeft className="h-3.5 w-3.5" />
              Previous
            </button>
            <div className="px-4 text-[13px] font-extrabold text-[#061B3A]">June 2026</div>
            <button className="inline-flex h-[31px] items-center gap-1 rounded-[7px] border border-[#C5D8F8] px-3 text-[12px] font-semibold text-[#1A56C4] hover:bg-[#E8F0FB]">
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          <StatTile label="Most occupied day" value="Sat (6/6)" icon={<Flame className="h-5 w-5 text-[#FF8A3D]" />} />
          <StatTile label="Busiest week" value="Week 4" icon={<LineChart className="h-5 w-5 text-[#1A56C4]" />} />
          <StatTile label="Revenue peak" value="RD$182K" icon={<WalletCards className="h-5 w-5 text-[#F59E0B]" />} />
          <StatTile label="Slowest day" value="Tue (16/6)" icon={<Timer className="h-5 w-5 text-[#6B7A99]" />} />
        </div>

        <section className="overflow-hidden rounded-[10px] border border-[#D7E1F0] bg-white p-4">
          <div className="grid grid-cols-7 gap-1.5">
            {weekDays.map((weekDay) => (
              <div key={weekDay} className="py-2 text-center text-[10px] font-extrabold tracking-[0.08em] text-[#58709A]">
                {weekDay}
              </div>
            ))}

            {calendarCells.map((cell) =>
              cell.type === 'blank' ? (
                <div key={cell.id} className="min-h-[68px] rounded-[7px] bg-[#F8FAFD]" />
              ) : (
                <button
                  key={cell.id}
                  className={`group relative min-h-[68px] rounded-[7px] border p-2 text-left transition hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(26,86,196,0.14)] ${getDemandStyle(cell.day)} ${
                    cell.day.today ? 'ring-2 ring-[#1A56C4] ring-offset-1' : ''
                  }`}
                >
                  <div className="flex items-center gap-1">
                    <span className="text-[12px] font-extrabold leading-none">{cell.day.day}</span>
                    {cell.day.today && (
                      <span className="rounded-full bg-[#1A56C4] px-1.5 py-0.5 text-[8px] font-extrabold leading-none text-white">
                        TODAY
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-[11px] font-extrabold leading-none">{cell.day.occupancy}%</div>
                  <div className={`mt-1 text-[10px] ${cell.day.event ? 'text-white/85' : 'text-current/70'}`}>{cell.day.reservations} res.</div>
                  {cell.day.event && (
                    <div className="absolute inset-x-2 bottom-2 truncate rounded-[4px] bg-white/25 px-1.5 py-0.5 text-[9px] font-bold text-white">
                      {cell.day.event}
                    </div>
                  )}
                </button>
              )
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#D7E1F0] pt-3 text-[11px] font-medium text-[#58709A]">
            <span className="font-extrabold text-[#1E2A3A]">Occupancy:</span>
            <span className="inline-flex items-center gap-1"><i className="h-3 w-3 rounded-[3px] border border-[#BAE6FD] bg-[#E0F2FE]" /> Low 0-30%</span>
            <span className="inline-flex items-center gap-1"><i className="h-3 w-3 rounded-[3px] border border-[#FACC15] bg-[#FFF8BC]" /> Medium 31-60%</span>
            <span className="inline-flex items-center gap-1"><i className="h-3 w-3 rounded-[3px] border border-[#FF8A3D] bg-[#FFD4A3]" /> High 61-80%</span>
            <span className="inline-flex items-center gap-1"><i className="h-3 w-3 rounded-[3px] border border-[#FF6B6B] bg-[#FF9B9F]" /> Very high 81-100%</span>
            <span className="inline-flex items-center gap-1"><i className="h-3 w-3 rounded-[3px] bg-[#2D6DD8]" /> Event</span>
          </div>
        </section>
      </div>
    </AdminLayoutWrapper>
  )
}
