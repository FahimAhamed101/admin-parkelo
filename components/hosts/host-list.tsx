'use client'

import { useState, useMemo } from 'react'
import { Host } from '@/lib/types'
import { FilterBar } from '@/components/common/filter-bar'
import { Pagination } from '@/components/common/pagination'
import { Mail, Star, CheckCircle, Clock } from 'lucide-react'

interface HostListProps {
  hosts: Host[]
  onSelectHost: (host: Host) => void
}

export function HostList({ hosts, onSelectHost }: HostListProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [verificationFilter, setVerificationFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const filteredHosts = useMemo(() => {
    return hosts.filter((host) => {
      const matchesSearch =
        host.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        host.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (host.businessName?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false)
      const matchesVerification =
        !verificationFilter || host.verificationStatus === verificationFilter

      return matchesSearch && matchesVerification
    })
  }, [hosts, searchTerm, verificationFilter])

  const paginatedHosts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredHosts.slice(start, start + itemsPerPage)
  }, [filteredHosts, currentPage])

  const totalPages = Math.ceil(filteredHosts.length / itemsPerPage)

  return (
    <div className="space-y-6">
      <FilterBar
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        filters={[
          {
            label: 'Verification',
            value: verificationFilter,
            onChange: setVerificationFilter,
            options: [
              { label: 'Pending', value: 'pending' },
              { label: 'Verified', value: 'verified' },
              { label: 'Rejected', value: 'rejected' },
            ],
          },
        ]}
        placeholder="Search by name, email or business..."
      />

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Host Info
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Business
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Verification
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Spaces
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Revenue
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Rating
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {paginatedHosts.map((host) => (
              <tr
                key={host.id}
                onClick={() => onSelectHost(host)}
                className="hover:bg-gray-50 cursor-pointer transition"
              >
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{host.name}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                      <Mail className="w-3 h-3" /> {host.email}
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  {host.businessName || '—'}
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                    host.verificationStatus === 'verified'
                      ? 'bg-green-100 text-green-800'
                      : host.verificationStatus === 'pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                  }`}>
                    {host.verificationStatus === 'verified' && <CheckCircle className="w-3 h-3" />}
                    {host.verificationStatus === 'pending' && <Clock className="w-3 h-3" />}
                    {host.verificationStatus.charAt(0).toUpperCase() + host.verificationStatus.slice(1)}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                  {host.registeredSpaces}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                  ${(host.totalRevenueGenerated / 1000).toFixed(1)}K
                </td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900 flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  {host.averageRating.toFixed(1)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalItems={filteredHosts.length}
        itemsPerPage={itemsPerPage}
      />
    </div>
  )
}
