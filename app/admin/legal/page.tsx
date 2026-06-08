'use client'

import { useMemo } from 'react'
import { AdminLayoutWrapper } from '@/components/admin/layout-wrapper'
import { FilterBar } from '@/components/common/filter-bar'
import { StatCard } from '@/components/common/stat-card'
import {
  getAllHosts,
  getAllUsers,
  getAuditLogs,
  getComplianceInvoices,
  getWithholdings,
} from '@/lib/mock-data'
import { formatDate, formatDateTime } from '@/lib/format'
import { Download, FileText, Landmark, ShieldAlert, UserCheck } from 'lucide-react'

function exportCsv(filename: string, rows: Record<string, string | number | boolean | undefined>[]) {
  const headers = Object.keys(rows[0] ?? {})
  const csv = [
    headers.join(','),
    ...rows.map((row) =>
      headers
        .map((header) => `"${String(row[header] ?? '').replaceAll('"', '""')}"`)
        .join(',')
    ),
  ].join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = filename
  link.click()
}

export default function LegalPage() {
  const users = useMemo(() => getAllUsers(), [])
  const hosts = useMemo(() => getAllHosts(), [])
  const invoices = useMemo(() => getComplianceInvoices(), [])
  const withholdings = useMemo(() => getWithholdings(), [])
  const logs = useMemo(() => getAuditLogs(), [])

  const pendingTax = useMemo(
    () => invoices.filter((invoice) => invoice.status !== 'void').reduce((sum, invoice) => sum + invoice.taxAmount, 0),
    [invoices]
  )
  const usersWithoutId = useMemo(() => users.filter((user) => !user.idVerified), [users])
  const hostsWithoutBank = useMemo(() => hosts.filter((host) => !host.bankVerified), [hosts])
  const amlAlerts = useMemo(() => invoices.filter((invoice) => invoice.amount > 800), [invoices])

  return (
    <AdminLayoutWrapper title="Legal, Tax & Compliance">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="e-CF Issued" value={invoices.filter((invoice) => invoice.status === 'issued').length} icon={<FileText className="w-6 h-6" />} />
        <StatCard label="Tax Pending Remit" value={`$${pendingTax.toFixed(0)}`} icon={<Landmark className="w-6 h-6" />} />
        <StatCard label="Users without ID" value={usersWithoutId.length} icon={<UserCheck className="w-6 h-6" />} />
        <StatCard label="Hosts without bank verification" value={hostsWithoutBank.length} icon={<ShieldAlert className="w-6 h-6" />} />
      </div>

      <FilterBar
        onExport={() =>
          exportCsv(
            'compliance-invoices.csv',
            invoices.map((invoice) => ({
              id: invoice.id,
              ncf: invoice.ncf,
              date: formatDate(invoice.date),
              amount: invoice.amount.toFixed(2),
              tax: invoice.taxAmount.toFixed(2),
              status: invoice.status,
            }))
          )
        }
        placeholder="Compliance search is summary-only in this view..."
      />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Issued e-CF Invoices</h3>
              <button
                onClick={() =>
                  exportCsv(
                    'e-cf-invoices.csv',
                    invoices.map((invoice) => ({
                      invoice: invoice.id,
                      ncf: invoice.ncf,
                      amount: invoice.amount,
                      tax: invoice.taxAmount,
                      status: invoice.status,
                    }))
                  )
                }
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">NCF</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Tax</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {invoices.map((invoice) => (
                  <tr key={invoice.id}>
                    <td className="px-6 py-4 text-sm font-mono text-gray-900">{invoice.ncf}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{formatDate(invoice.date)}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">${invoice.amount.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">${invoice.taxAmount.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Users without Verified ID</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {usersWithoutId.slice(0, 8).map((user) => (
                <div key={user.id} className="px-6 py-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-red-100 text-red-800">
                    KYC risk
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Withholding Report</h3>
            </div>
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Host</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Base</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Income Tax</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">VAT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {withholdings.map((row) => (
                  <tr key={row.hostName}>
                    <td className="px-6 py-4 text-sm text-gray-900">{row.hostName}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">${row.baseAmount.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">${row.incomeTax.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">${row.vat.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Hosts without Verified Bank Account</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {hostsWithoutBank.slice(0, 8).map((host) => (
                <div key={host.id} className="px-6 py-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{host.name}</p>
                    <p className="text-xs text-gray-500">{host.withdrawalAccount}</p>
                  </div>
                  <button
                    onClick={() => alert(`Bank account review queued for ${host.name}`)}
                    className="text-xs font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-700"
                  >
                    Review
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">AML Watchlist</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {amlAlerts.map((invoice) => (
                <div key={invoice.id} className="px-6 py-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{invoice.ncf}</p>
                    <p className="text-xs text-gray-500">Amount ${invoice.amount.toFixed(2)}</p>
                  </div>
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-yellow-100 text-yellow-800">
                    Review
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Admin Audit Log</h3>
            </div>
            <div className="divide-y divide-gray-200 max-h-[320px] overflow-auto">
              {logs.map((entry) => (
                <div key={entry.id} className="px-6 py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {entry.adminName} - {entry.section}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{entry.details}</p>
                    </div>
                    <span className="text-xs text-gray-500">{formatDateTime(entry.createdAt)}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2 font-mono">{entry.ipAddress}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayoutWrapper>
  )
}
