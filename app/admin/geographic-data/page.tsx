'use client'

import { useMemo, useState } from 'react'
import { AdminLayoutWrapper } from '@/components/admin/layout-wrapper'
import { Building2, Map, MapPin, TrendingUp } from 'lucide-react'

type Zone = {
  name: string
  occupancy: number
  spaces: number
  price: string
  ratio: string
  tone: 'green' | 'blue' | 'yellow' | 'red'
  lots: Array<{ name: string; spaces: number; occupancy: number; x: number; y: number }>
}

const zones: Zone[] = [
  {
    name: 'Piantini',
    occupancy: 87,
    spaces: 284,
    price: 'RD$142/h',
    ratio: '8.4:1',
    tone: 'green',
    lots: [
      { name: 'Piantini #4', spaces: 42, occupancy: 91, x: 46, y: 36 },
      { name: 'Lincoln Plaza', spaces: 68, occupancy: 88, x: 55, y: 43 },
      { name: 'Churchill North', spaces: 36, occupancy: 81, x: 38, y: 52 },
    ],
  },
  {
    name: 'Naco',
    occupancy: 81,
    spaces: 196,
    price: 'RD$134/h',
    ratio: '7.7:1',
    tone: 'green',
    lots: [
      { name: 'Naco Central', spaces: 58, occupancy: 92, x: 53, y: 40 },
      { name: 'Lope de Vega', spaces: 45, occupancy: 79, x: 61, y: 54 },
    ],
  },
  {
    name: 'Zona Colonial',
    occupancy: 72,
    spaces: 142,
    price: 'RD$118/h',
    ratio: '5.9:1',
    tone: 'blue',
    lots: [
      { name: 'Colonial Lot A', spaces: 36, occupancy: 74, x: 35, y: 58 },
      { name: 'Catedral East', spaces: 31, occupancy: 69, x: 42, y: 47 },
    ],
  },
  {
    name: 'Bella Vista',
    occupancy: 65,
    spaces: 118,
    price: 'RD$127/h',
    ratio: '5.2:1',
    tone: 'blue',
    lots: [
      { name: 'Bella Vista 2', spaces: 29, occupancy: 61, x: 59, y: 62 },
      { name: 'Sarasota', spaces: 38, occupancy: 67, x: 67, y: 48 },
    ],
  },
  {
    name: 'Poligono',
    occupancy: 43,
    spaces: 88,
    price: 'RD$96/h',
    ratio: '3.4:1',
    tone: 'yellow',
    lots: [{ name: 'Poligono Lot', spaces: 32, occupancy: 43, x: 48, y: 66 }],
  },
  {
    name: 'Evaristo M.',
    occupancy: 38,
    spaces: 72,
    price: 'RD$91/h',
    ratio: '3.0:1',
    tone: 'yellow',
    lots: [{ name: 'Evaristo Center', spaces: 27, occupancy: 38, x: 72, y: 38 }],
  },
  {
    name: 'Gazcue',
    occupancy: 28,
    spaces: 44,
    price: 'RD$84/h',
    ratio: '1.8:1',
    tone: 'red',
    lots: [{ name: 'Gazcue South', spaces: 18, occupancy: 28, x: 33, y: 34 }],
  },
  {
    name: 'Ciudad Nueva',
    occupancy: 12,
    spaces: 14,
    price: 'RD$78/h',
    ratio: '1.1:1',
    tone: 'red',
    lots: [{ name: 'Ciudad Nueva Lot', spaces: 14, occupancy: 12, x: 25, y: 70 }],
  },
]

const toneClass = {
  green: 'border-[#B7F0D0] bg-[#D9FBE8] text-[#007F4E]',
  blue: 'border-[#C5D8F8] bg-[#DCEBFF] text-[#1240A0]',
  yellow: 'border-[#F6E28A] bg-[#FFF2BF] text-[#92400E]',
  red: 'border-[#F2C8C8] bg-[#F8DADA] text-[#B42318]',
}

function KpiCard({
  label,
  value,
  detail,
  icon,
  danger,
}: {
  label: string
  value: string
  detail?: string
  icon: React.ReactNode
  danger?: boolean
}) {
  return (
    <div className={`relative overflow-hidden rounded-[10px] border bg-white px-4 py-3 ${danger ? 'border-red-200' : 'border-[#D7E1F0]'}`}>
      <div className="text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#58709A]">{label}</div>
      <div className={`mt-2 text-[22px] font-extrabold leading-none ${danger ? 'text-[#FF2D2D]' : 'text-[#061B3A]'}`}>{value}</div>
      {detail && <div className={`mt-1 text-[11px] ${danger ? 'text-[#FF2D2D]' : 'text-[#58709A]'}`}>{detail}</div>}
      <div className="absolute right-4 top-4 opacity-20">{icon}</div>
    </div>
  )
}

export default function GeographicDataPage() {
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null)
  const activeZone = selectedZone ?? zones[0]

  const totalSpaces = useMemo(() => zones.reduce((sum, zone) => sum + zone.spaces, 0), [])

  return (
    <AdminLayoutWrapper title="Geographic Data">
      <div className="space-y-4">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[#061B3A]">Geographic Data</h1>
          <p className="mt-1 text-[12px] text-[#58709A]">Parking spaces by zone, city, and province.</p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard label="Zones with coverage" value={String(zones.length)} detail="View all ->" icon={<Map className="h-5 w-5 text-[#1A56C4]" />} />
          <KpiCard label="Most active zone" value={activeZone.name} detail={`${activeZone.occupancy}% occupancy`} icon={<TrendingUp className="h-5 w-5 text-[#19A96A]" />} />
          <KpiCard label="Max demand/supply ratio" value={activeZone.ratio} detail="Ciudad Nueva is urgent" danger icon={<Building2 className="h-5 w-5 text-[#FF2D2D]" />} />
          <KpiCard label="Average price/zone" value={activeZone.price} icon={<MapPin className="h-5 w-5 text-[#F59E0B]" />} />
        </div>

        <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(360px,0.95fr)_minmax(0,1.9fr)]">
          <section className="rounded-[10px] border border-[#D7E1F0] bg-white p-4">
            <div className="mb-3 text-[13px] font-extrabold text-[#061B3A]">Zones - select one to view spaces</div>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4 xl:grid-cols-4">
              {zones.map((zone) => (
                <button
                  key={zone.name}
                  onClick={() => setSelectedZone(zone)}
                  className={`min-h-[64px] rounded-[7px] border px-3 py-2 text-center transition hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(26,86,196,0.12)] ${toneClass[zone.tone]} ${
                    activeZone.name === zone.name ? 'ring-2 ring-[#1A56C4] ring-offset-1' : ''
                  }`}
                >
                  <div className="truncate text-[11px] font-bold">{zone.name}</div>
                  <div className="mt-1 text-[18px] font-extrabold leading-none">{zone.occupancy}%</div>
                  <div className="mt-1 text-[10px] font-medium opacity-80">{zone.spaces} spaces</div>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-[10px] border border-[#D7E1F0] bg-white p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[13px] font-extrabold text-[#061B3A]">Zone Map</div>
                <div className="text-[11px] text-[#58709A]">{activeZone.name} - {activeZone.spaces} of {totalSpaces} listed spaces</div>
              </div>
              <span className="rounded-full bg-[#E8F0FB] px-2 py-1 text-[10px] font-extrabold text-[#1240A0]">
                {activeZone.occupancy}% occupied
              </span>
            </div>

            <div className="relative min-h-[320px] overflow-hidden rounded-[8px] border border-[#CFE0F7] bg-[#E6F0FF]">
              <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(#CFE0F7_1px,transparent_1px),linear-gradient(90deg,#CFE0F7_1px,transparent_1px)] [background-size:34px_34px]" />
              <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-[8px] bg-white/80 text-[#1A56C4] shadow-sm">
                  <Map className="h-5 w-5" />
                </div>
                <div className="text-[13px] font-extrabold text-[#004FD8]">{activeZone.name}</div>
                <div className="mt-1 text-[11px] text-[#58709A]">Select a marker to inspect a parking space</div>
              </div>

              {activeZone.lots.map((lot) => (
                <button
                  key={lot.name}
                  className="absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-[7px] border border-[#1A56C4] bg-white px-2 py-1 text-left shadow-[0_6px_18px_rgba(26,86,196,0.18)] transition hover:scale-105"
                  style={{ left: `${lot.x}%`, top: `${lot.y}%` }}
                >
                  <div className="text-[10px] font-extrabold text-[#061B3A]">{lot.name}</div>
                  <div className="text-[9px] font-bold text-[#58709A]">{lot.spaces} spaces - {lot.occupancy}%</div>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </AdminLayoutWrapper>
  )
}
