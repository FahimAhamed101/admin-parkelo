'use client'

import { useState, useMemo } from 'react'
import { AdminLayoutWrapper } from '@/components/admin/layout-wrapper'
import { FilterBar } from '@/components/common/filter-bar'
import { Pagination } from '@/components/common/pagination'
import { Space } from '@/lib/types'
import { getAllSpaces } from '@/lib/mock-data'
import { MapPin, Users, Star, AlertCircle } from 'lucide-react'

export default function SpacesPage() {
  const spaces = useMemo(() => getAllSpaces(), [])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const filteredSpaces = useMemo(() => {
    return spaces.filter((space) => {
      const matchesSearch =
        space.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        space.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        space.city.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = !statusFilter || space.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [spaces, searchTerm, statusFilter])

  const paginatedSpaces = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredSpaces.slice(start, start + itemsPerPage)
  }, [filteredSpaces, currentPage])

  const totalPages = Math.ceil(filteredSpaces.length / itemsPerPage)

  return (
    <AdminLayoutWrapper title="Space Management">
      <FilterBar
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        filters={[
          {
            label: 'Status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              { label: 'Active', value: 'active' },
              { label: 'Inactive', value: 'inactive' },
              { label: 'Under Review', value: 'under_review' },
              { label: 'Paused', value: 'paused' },
              { label: 'Suspended', value: 'suspended' },
              { label: 'Deleted', value: 'deleted' },
            ],
          },
        ]}
        placeholder="Search by name, address or city..."
      />

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Space Info
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Host
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Location
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Capacity
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Occupancy
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Rating
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {paginatedSpaces.map((space) => (
              <tr key={space.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{space.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{space.id}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{space.hostName}</td>
                <td className="px-6 py-4 text-sm text-gray-700 flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {space.city}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {space.capacity}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  {space.currentOccupancy}/{space.capacity}
                  <div className="w-12 h-2 bg-gray-200 rounded-full mt-1">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{
                        width: `${(space.currentOccupancy / space.capacity) * 100}%`,
                      }}
                    ></div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900 flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  {space.averageRating.toFixed(1)}
                </td>
                <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    space.status === 'active'
                      ? 'bg-green-100 text-green-800'
                      : space.status === 'inactive'
                        ? 'bg-gray-100 text-gray-800'
                        : space.status === 'paused'
                          ? 'bg-orange-100 text-orange-800'
                          : space.status === 'suspended' || space.status === 'deleted'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {space.reportsCount > 0 && <AlertCircle className="w-3 h-3 mr-1" />}
                    {space.status}
                  </span>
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
        totalItems={filteredSpaces.length}
        itemsPerPage={itemsPerPage}
      />
    </AdminLayoutWrapper>
  )
}
