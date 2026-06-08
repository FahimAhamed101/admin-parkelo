'use client'

import { useState, useMemo } from 'react'
import { AdminLayoutWrapper } from '@/components/admin/layout-wrapper'
import { HostList } from '@/components/hosts/host-list'
import { HostDetail } from '@/components/hosts/host-detail'
import { Host } from '@/lib/types'
import { getAllHosts } from '@/lib/mock-data'
import { ChevronLeft } from 'lucide-react'

export default function HostsPage() {
  const hosts = useMemo(() => getAllHosts(), [])
  const [selectedHost, setSelectedHost] = useState<Host | null>(null)

  if (selectedHost) {
    return (
      <AdminLayoutWrapper title={`Host: ${selectedHost.name}`}>
        <button
          onClick={() => setSelectedHost(null)}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-4"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Hosts
        </button>
        <HostDetail host={selectedHost} />
      </AdminLayoutWrapper>
    )
  }

  return (
    <AdminLayoutWrapper title="Host Management">
      <HostList hosts={hosts} onSelectHost={setSelectedHost} />
    </AdminLayoutWrapper>
  )
}
