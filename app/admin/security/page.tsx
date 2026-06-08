'use client'

import { useMemo } from 'react'
import { AdminLayoutWrapper } from '@/components/admin/layout-wrapper'
import { StatCard } from '@/components/common/stat-card'
import { getAuditLogs, getSecurityMetrics } from '@/lib/mock-data'
import { formatDateTime } from '@/lib/format'
import { AlertTriangle, Clock3, PlugZap, ShieldCheck, ShieldX } from 'lucide-react'

export default function SecurityPage() {
  const metrics = useMemo(() => getSecurityMetrics(), [])
  const logs = useMemo(() => getAuditLogs(), [])

  const integrations = [
    { name: 'Cardnet', status: 'operational', color: 'bg-green-100 text-green-800' },
    { name: 'Supabase', status: 'operational', color: 'bg-green-100 text-green-800' },
    { name: 'Google Maps API', status: 'degraded', color: 'bg-yellow-100 text-yellow-800' },
    { name: 'SMS provider', status: 'operational', color: 'bg-green-100 text-green-800' },
    { name: 'Email provider', status: 'operational', color: 'bg-green-100 text-green-800' },
  ]

  const unauthorizedAttempts = metrics.find((metric) => metric.label === 'Unauthorized access attempts')?.value ?? 14

  return (
    <AdminLayoutWrapper title="Technology & Security">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="API response time" value="382ms" trend={11} icon={<Clock3 className="w-6 h-6" />} />
        <StatCard label="System uptime" value="99.94%" trend={1} icon={<ShieldCheck className="w-6 h-6" />} />
        <StatCard label="System error rate" value="0.07%" trend={-12} icon={<AlertTriangle className="w-6 h-6" />} />
        <StatCard label="Unauthorized attempts" value={unauthorizedAttempts} trend={-5} icon={<ShieldX className="w-6 h-6" />} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Metrics</h3>
          <div className="space-y-4">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-900">{metric.label}</p>
                  <p className="text-sm text-gray-600">
                    {metric.value}
                    {metric.unit}
                  </p>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      metric.severity === 'warn'
                        ? 'bg-yellow-500'
                        : metric.severity === 'critical'
                          ? 'bg-red-500'
                          : 'bg-green-500'
                    }`}
                    style={{
                      width:
                        metric.unit === '%' && metric.label === 'System uptime'
                          ? '99%'
                          : metric.unit === '%' && metric.label === 'System error rate'
                            ? '7%'
                            : '80%',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <PlugZap className="w-5 h-5" />
            External Integrations
          </h3>
          <div className="space-y-3">
            {integrations.map((integration) => (
              <div key={integration.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-900">{integration.name}</p>
                <span className={`text-xs font-medium px-3 py-1 rounded-full ${integration.color}`}>
                  {integration.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Admin Panel Audit Log</h3>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Admin</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Section</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Action</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">IP</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {logs.map((entry) => (
              <tr key={entry.id}>
                <td className="px-6 py-4 text-sm text-gray-900">{entry.adminName}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{entry.section}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{entry.action}</td>
                <td className="px-6 py-4 text-sm font-mono text-gray-700">{entry.ipAddress}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{formatDateTime(entry.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayoutWrapper>
  )
}
