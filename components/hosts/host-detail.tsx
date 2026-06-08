'use client'

import { useEffect, useState } from 'react'
import { Host } from '@/lib/types'
import { formatDate } from '@/lib/format'
import { Shield, CheckCircle, Percent, CreditCard, MessageSquare, Download, ChevronDown, Star, FileText, Wallet } from 'lucide-react'

interface HostDetailProps {
  host: Host
}

export function HostDetail({ host }: HostDetailProps) {
  const [currentHost, setCurrentHost] = useState(host)
  const [showActions, setShowActions] = useState(true)
  const [showSuspendModal, setShowSuspendModal] = useState(false)
  const [showCommissionModal, setShowCommissionModal] = useState(false)
  const [commissionValue, setCommissionValue] = useState(String(host.commissionPercentage))

  useEffect(() => {
    setCurrentHost(host)
    setCommissionValue(String(host.commissionPercentage))
  }, [host])

  const actions = [
    {
      label: 'Approve Verification',
      icon: CheckCircle,
      action: () => setCurrentHost((prev) => ({ ...prev, verificationStatus: 'verified' })),
      color: 'text-green-600 hover:bg-green-50',
    },
    {
      label: 'Suspend Host',
      icon: Shield,
      action: () => setShowSuspendModal(true),
      color: 'text-red-600 hover:bg-red-50',
    },
    {
      label: 'Modify Commission',
      icon: Percent,
      action: () => setShowCommissionModal(true),
      color: 'text-blue-600 hover:bg-blue-50',
    },
    {
      label: 'Force Fund Withdrawal',
      icon: CreditCard,
      action: () => alert(`Withdrawal initiated for ${currentHost.name}`),
      color: 'text-purple-600 hover:bg-purple-50',
    },
    {
      label: 'View Chat History',
      icon: MessageSquare,
      action: () => alert('Opening chat history...'),
      color: 'text-orange-600 hover:bg-orange-50',
    },
    {
      label: currentHost.isPremium ? 'Remove Premium' : 'Assign Premium',
      icon: Star,
      action: () =>
        setCurrentHost((prev) => ({
          ...prev,
          isPremium: !prev.isPremium,
          verificationStatus: !prev.isPremium ? 'premium' : 'verified',
        })),
      color: 'text-yellow-600 hover:bg-yellow-50',
    },
    {
      label: currentHost.bankVerified ? 'Block Withdrawal Account' : 'Restore Withdrawal Account',
      icon: Wallet,
      action: () =>
        setCurrentHost((prev) => ({
          ...prev,
          bankVerified: !prev.bankVerified,
        })),
      color: 'text-slate-600 hover:bg-slate-50',
    },
    {
      label: 'Add Internal Note',
      icon: FileText,
      action: () => {
        const note = window.prompt('Internal note', currentHost.internalNote ?? '')
        if (note === null) return
        setCurrentHost((prev) => ({ ...prev, internalNote: note }))
      },
      color: 'text-indigo-600 hover:bg-indigo-50',
    },
    {
      label: 'Export History',
      icon: Download,
      action: () => alert('Exporting host history...'),
      color: 'text-gray-600 hover:bg-gray-50',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{host.name}</h2>
            <p className="text-gray-600 mt-1">{currentHost.businessName}</p>

            <div className="flex items-center gap-4 mt-4">
              <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium gap-2 ${
                currentHost.verificationStatus === 'verified' || currentHost.verificationStatus === 'premium'
                  ? 'bg-green-100 text-green-800'
                  : currentHost.verificationStatus === 'pending'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
              }`}>
                <CheckCircle className="w-4 h-4" />
                {currentHost.verificationStatus}
              </span>
              {currentHost.isPremium && (
                <span className="px-4 py-2 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                  Premium Host
                </span>
              )}
              <span className="text-sm text-gray-600">
                Joined {formatDate(currentHost.joinedDate)}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
          <div>
            <p className="text-xs text-gray-600 uppercase font-medium">Email</p>
            <p className="text-sm text-gray-900 mt-1 break-all">{currentHost.email}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600 uppercase font-medium">Phone</p>
            <p className="text-sm text-gray-900 mt-1">{currentHost.phone}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600 uppercase font-medium">Commission</p>
            <p className="text-sm text-gray-900 mt-1 font-medium">{currentHost.commissionPercentage}%</p>
          </div>
          <div>
            <p className="text-xs text-gray-600 uppercase font-medium">Withdrawal Account</p>
            <p className="text-sm text-gray-900 mt-1 font-mono">{currentHost.withdrawalAccount}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-6 border-t border-gray-200">
          <div>
            <p className="text-xs text-gray-600 uppercase font-medium">Bank Verified</p>
            <p className="text-sm text-gray-900 mt-1">{currentHost.bankVerified ? 'Yes' : 'No'}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600 uppercase font-medium">Premium Renewal</p>
            <p className="text-sm text-gray-900 mt-1">{currentHost.premiumRenewalDate ? formatDate(currentHost.premiumRenewalDate) : 'N/A'}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600 uppercase font-medium">Review Flag</p>
            <p className="text-sm text-gray-900 mt-1">{currentHost.underReview ? 'Under review' : 'Clear'}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600 uppercase font-medium">Internal Note</p>
            <p className="text-sm text-gray-900 mt-1 truncate">{currentHost.internalNote || 'None'}</p>
          </div>
        </div>
      </div>

      {/* Financial Metrics */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Information</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-600 uppercase font-medium">Total Revenue</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              ${(currentHost.totalRevenueGenerated / 1000).toFixed(1)}K
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-600 uppercase font-medium">Payments Received</p>
            <p className="text-2xl font-bold text-green-600 mt-2">
              ${(currentHost.totalPaymentsReceived / 1000).toFixed(1)}K
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-600 uppercase font-medium">Registered Spaces</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">{currentHost.registeredSpaces}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-600 uppercase font-medium">Average Rating</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">{currentHost.averageRating.toFixed(1)}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-600 uppercase font-medium">Cancellations Penalties</p>
            <p className="text-2xl font-bold text-red-600 mt-2">{currentHost.cancellationsPenalties}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-600 uppercase font-medium">Disputes Received</p>
            <p className="text-2xl font-bold text-orange-600 mt-2">{currentHost.disputesReceived}</p>
          </div>
        </div>
      </div>

      {/* Admin Actions */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <button
          onClick={() => setShowActions(!showActions)}
          className="w-full px-6 py-4 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition border-b border-gray-200"
        >
          <h3 className="text-lg font-semibold text-gray-900">Admin Actions</h3>
          <ChevronDown className={`w-5 h-5 transition ${showActions ? 'rotate-180' : ''}`} />
        </button>

        {showActions && (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-3">
            {actions.map((action) => {
              const Icon = action.icon
              return (
                <button
                  key={action.label}
                  onClick={action.action}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg border border-gray-200 text-left transition ${action.color}`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{action.label}</span>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Modals */}
      {showSuspendModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg max-w-sm mx-4">
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-900">Suspend Host</h3>
              <p className="text-gray-600 mt-2">Are you sure you want to suspend {host.name}&apos;s account?</p>
              <div className="mt-6 flex gap-3">
                <button
                    onClick={() => setShowSuspendModal(false)}
                    className="flex-1 px-4 py-2 rounded-lg border border-gray-200 text-gray-900 font-medium hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                    setCurrentHost((prev) => ({ ...prev, verificationStatus: 'suspended' }))
                    alert('Host suspended')
                    setShowSuspendModal(false)
                  }}
                    className="flex-1 px-4 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700"
                  >
                  Suspend
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showCommissionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg max-w-sm mx-4">
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-900">Modify Commission</h3>
              <input
                type="number"
                placeholder="Commission percentage"
                value={commissionValue}
                onChange={(e) => setCommissionValue(e.target.value)}
                className="w-full mt-4 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setShowCommissionModal(false)}
                  className="flex-1 px-4 py-2 rounded-lg border border-gray-200 text-gray-900 font-medium hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    const nextCommission = Number(commissionValue)
                    if (Number.isFinite(nextCommission)) {
                      setCurrentHost((prev) => ({ ...prev, commissionPercentage: nextCommission }))
                    }
                    alert('Commission updated')
                    setShowCommissionModal(false)
                  }}
                  className="flex-1 px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700"
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
