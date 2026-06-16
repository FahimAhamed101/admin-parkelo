'use client'

import { LiveInsightsPage, commonLists, commonMetrics } from './live-insights-page'

const bookingStatusRows = (data: any) =>
  Object.entries(data.breakdowns.bookingsByStatus || {}).map(([status, count]) => ({
    status: status.replaceAll('_', ' '),
    count,
    type: 'Reservation state',
  }))

const parkingStatusRows = (data: any) =>
  Object.entries(data.breakdowns.parkingsByStatus || {}).map(([status, count]) => ({
    status: status.replaceAll('_', ' '),
    count,
    type: 'Listing state',
  }))

const supportStatusRows = (data: any) =>
  Object.entries(data.breakdowns.supportByStatus || {}).map(([status, count]) => ({
    status: status.replaceAll('_', ' '),
    count,
    type: 'Support state',
  }))

const statusColumns = [
  { label: 'Status', value: (row: Record<string, any>) => row.status },
  { label: 'Type', value: (row: Record<string, any>) => row.type },
  { label: 'Count', value: (row: Record<string, any>) => row.count },
]

export function AlertsLivePage() {
  return (
    <LiveInsightsPage
      title="Active Alerts"
      subtitle="Operational exceptions generated from live support tickets, bookings, payouts, and review queues."
      metrics={[commonMetrics.support, commonMetrics.bookings, commonMetrics.parkings, commonMetrics.revenue]}
      lists={[
        { title: 'Support alerts', rows: (data) => data.recent.supportTickets, columns: commonLists.support.columns },
        { title: 'Booking states', rows: bookingStatusRows, columns: statusColumns },
      ]}
    />
  )
}

export function AnalyticsLivePage() {
  return (
    <LiveInsightsPage
      title="Analytics"
      subtitle="Live platform funnel indicators from users, listings, bookings, revenue, and support data."
      metrics={[commonMetrics.users, commonMetrics.parkings, commonMetrics.bookings, commonMetrics.revenue]}
      lists={[
        commonLists.bookings,
        { title: 'Listing states', rows: parkingStatusRows, columns: statusColumns },
      ]}
    />
  )
}

export function OperationsLivePage({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <LiveInsightsPage
      title={title}
      subtitle={subtitle}
      metrics={[commonMetrics.bookings, commonMetrics.parkings, commonMetrics.support, commonMetrics.revenue]}
      lists={[commonLists.bookings, commonLists.parkings]}
    />
  )
}

export function FinanceLivePage({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <LiveInsightsPage
      title={title}
      subtitle={subtitle}
      metrics={[commonMetrics.revenue, commonMetrics.bookings, commonMetrics.parkings, commonMetrics.users]}
      lists={[
        { title: 'Withdrawal states', rows: (data) => Object.entries(data.breakdowns.withdrawalsByStatus || {}).map(([status, count]) => ({ status: status.replaceAll('_', ' '), count, type: 'Payout state' })), columns: statusColumns },
        commonLists.bookings,
      ]}
    />
  )
}

export function ConfigLivePage({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <LiveInsightsPage
      title={title}
      subtitle={subtitle}
      metrics={[commonMetrics.users, commonMetrics.parkings, commonMetrics.support, commonMetrics.revenue]}
      lists={[
        { title: 'Admin-readable platform settings', rows: (data) => [
          { key: 'Booking records retained', value: data.summary.bookings, status: 'active' },
          { key: 'Host onboarding', value: data.summary.hosts, status: 'active' },
          { key: 'Support workflow', value: data.summary.supportOpen, status: 'active' },
          { key: 'Payout review', value: data.summary.pendingPayoutsLabel, status: 'active' },
        ], columns: [
          { label: 'Setting', value: (row) => row.key },
          { label: 'Live value', value: (row) => row.value },
          { label: 'Status', value: (row) => row.status },
        ] },
        commonLists.users,
      ]}
    />
  )
}

export function ComplianceLivePage({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <LiveInsightsPage
      title={title}
      subtitle={subtitle}
      metrics={[commonMetrics.revenue, commonMetrics.users, commonMetrics.bookings, commonMetrics.support]}
      lists={[commonLists.bookings, commonLists.support]}
    />
  )
}
