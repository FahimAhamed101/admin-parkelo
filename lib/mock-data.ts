'use client'

import {
  User,
  Host,
  Space,
  Reservation,
  Transaction,
  Alert,
  OvertimeCard,
  SearchMetric,
  RevenueData,
  DashboardMetrics,
  PeriodKPIs,
  PeriodType,
  SupportTicket,
  DisputeRecord,
  ComplianceInvoice,
  WithholdingRecord,
  SecurityMetric,
  AuditLogEntry,
} from './types'
import { ZONES, AMENITIES, VEHICLE_TYPES, PAYMENT_METHODS, TAX_RATE, PARKEALO_COMMISSION } from './constants'

let seed = 12345;
const random = () => {seed = (seed * 9301 + 49297) % 233280; return seed / 233280;}
const rand = (a: number, b: number) => Math.floor(random() * (b - a + 1)) + a
const getRandom = <T,>(arr: T[]) => arr[Math.floor(random() * arr.length)]

export function generateUsers(count = 100): User[] {
  const users: User[] = []
  const statuses: User['accountStatus'][] = ['active', 'suspended', 'inactive', 'blocked']
  for (let i = 0; i < count; i++) {
    const status = getRandom(statuses)
    users.push({
      id: `USER_${String(i + 1).padStart(5, '0')}`,
      name: `User ${i + 1}`,
      email: `user${i}@example.com`,
      phone: '+1' + rand(2000000000, 9999999999),
      accountStatus: status,
      joinedDate: new Date(Date.now() - rand(30, 730) * 24 * 60 * 60 * 1000),
      totalReservations: rand(1, 50),
      completedReservations: rand(0, 40),
      cancelledReservations: rand(0, 10),
      averageRating: parseFloat((3.5 + random() * 1.5).toFixed(1)),
      totalCharges: parseFloat((500 + random() * 49500).toFixed(2)),
      credits: parseFloat((random() * 5000).toFixed(2)),
      registeredVehicles: rand(1, 4),
      chargebacksCount: rand(0, 3),
      disputesCount: rand(0, 5),
      lastActivityDate: new Date(Date.now() - rand(0, 30) * 24 * 60 * 60 * 1000),
      lastLoginIp: `192.168.${rand(0, 255)}.${rand(1, 255)}`,
      device: getRandom(['iPhone 15 Pro', 'Samsung Galaxy S24', 'Pixel 9', 'iPad Air', 'Windows Laptop']),
      appVersion: getRandom(['5.1.0', '5.1.2', '5.2.0', '5.2.1']),
      underWatch: random() > 0.9,
      internalNote: random() > 0.85 ? 'Monitor for recurring support issues.' : '',
      idVerified: random() > 0.12,
    })
  }
  return users
}

export function generateHosts(count = 50): Host[] {
  const hosts: Host[] = []
  for (let i = 0; i < count; i++) {
    const revenue = parseFloat((5000 + random() * 495000).toFixed(2))
    hosts.push({
      id: `HOST_${String(i + 1).padStart(5, '0')}`,
      name: `Host ${i + 1}`,
      email: `host${i}@example.com`,
      phone: '+1' + rand(2000000000, 9999999999),
      businessName: `Parking Co ${i + 1}`,
      verificationStatus: getRandom(['pending', 'verified', 'rejected']),
      joinedDate: new Date(Date.now() - rand(30, 730) * 24 * 60 * 60 * 1000),
      registeredSpaces: rand(1, 10),
      totalRevenueGenerated: revenue,
      totalPaymentsReceived: parseFloat((revenue * (1 - TAX_RATE - PARKEALO_COMMISSION)).toFixed(2)),
      averageRating: parseFloat((3.5 + random() * 1.5).toFixed(1)),
      cancellationsPenalties: rand(0, 10),
      disputesReceived: rand(0, 5),
      isPremium: random() > 0.7,
      commissionPercentage: 15,
      withdrawalAccount: `****${rand(1000, 9999)}`,
      lastActivityDate: new Date(Date.now() - rand(0, 30) * 24 * 60 * 60 * 1000),
      bankVerified: random() > 0.15,
      premiumStartedAt: random() > 0.7 ? new Date(Date.now() - rand(30, 365) * 24 * 60 * 60 * 1000) : undefined,
      premiumRenewalDate: random() > 0.7 ? new Date(Date.now() + rand(7, 30) * 24 * 60 * 60 * 1000) : undefined,
      internalNote: random() > 0.8 ? 'Quarterly review required.' : '',
      underReview: random() > 0.9,
    })
  }
  return hosts
}

export function generateSpaces(hosts: Host[], count = 200): Space[] {
  const spaces: Space[] = []
  for (let i = 0; i < count; i++) {
    const host = getRandom(hosts)
    const capacity = rand(1, 100)
    spaces.push({
      id: `SPACE_${String(i + 1).padStart(5, '0')}`,
      name: `Space ${i + 1}`,
      address: `${rand(100, 9999)} Main St`,
      city: getRandom(ZONES),
      zipCode: `${rand(10000, 99999)}`,
      lat: 18.4 + random() * 0.1,
      lng: -69.95 + random() * 0.1,
      hostId: host.id,
      hostName: host.name,
      spaceType: getRandom(['parking_lot', 'garage', 'street', 'valet']),
      capacity,
      currentOccupancy: rand(0, Math.floor(capacity * 0.9)),
      hourlyRate: parseFloat((5 + random() * 20).toFixed(2)),
      dailyRate: parseFloat((30 + random() * 120).toFixed(2)),
      amenities: [getRandom(AMENITIES), getRandom(AMENITIES)],
      photoCount: rand(3, 15),
      verificationDate: new Date(Date.now() - rand(0, 365) * 24 * 60 * 60 * 1000),
      reportsCount: rand(0, 5),
      incidentsCount: rand(0, 3),
      averageRating: parseFloat((3.5 + random() * 1.5).toFixed(1)),
      completedReservations: rand(10, 500),
      totalReviews: rand(5, 200),
      status: getRandom(['active', 'inactive', 'under_review', 'paused', 'suspended', 'deleted']),
    })
  }
  return spaces
}

export function generateReservations(users: User[], hosts: Host[], spaces: Space[], count = 500): Reservation[] {
  const reservations: Reservation[] = []
  for (let i = 0; i < count; i++) {
    const user = getRandom(users)
    const host = getRandom(hosts)
    const space = getRandom(spaces)
    const startDate = new Date(Date.now() - rand(0, 30) * 24 * 60 * 60 * 1000)
    const durationHours = rand(1, 24)
    const endDate = new Date(startDate.getTime() + durationHours * 60 * 60 * 1000)
    const isOvertime = random() > 0.85
    const amount = space.hourlyRate * durationHours

    reservations.push({
      id: `RES_${String(i + 1).padStart(5, '0')}`,
      confirmationNumber: `CONF${rand(100000, 999999)}`,
      userId: user.id,
      userName: user.name,
      hostId: host.id,
      hostName: host.name,
      spaceId: space.id,
      spaceName: space.name,
      startTime: startDate,
      endTime: endDate,
      actualEndTime: isOvertime ? new Date(endDate.getTime() + rand(0, 300) * 60 * 1000) : undefined,
      status: isOvertime ? 'overtime' : getRandom(['confirmed', 'active', 'completed', 'cancelled', 'disputed', 'no_show']),
      vehicleType: getRandom(VEHICLE_TYPES),
      plateNumber: `${rand(1000, 9999)}ABC`,
      amount,
      overtimeHours: isOvertime ? rand(1, 5) : undefined,
      overtimeMinutes: isOvertime ? rand(0, 59) : undefined,
      overtimeAmount: isOvertime ? parseFloat((amount * (0.5 + random())).toFixed(2)) : undefined,
      overtimeStatus: isOvertime ? getRandom(['pending', 'charged', 'error', 'waived']) : undefined,
      paymentMethod: getRandom(PAYMENT_METHODS),
      paymentStatus: getRandom(['completed', 'pending', 'failed', 'refunded']),
      userRating: parseFloat((3 + random() * 2).toFixed(1)),
      hostRating: parseFloat((3 + random() * 2).toFixed(1)),
      cancellationReason:
        random() > 0.85 ? getRandom(['User no-show', 'Host unavailable', 'System issue', 'Payment failed']) : undefined,
      isOvertime,
    })
  }
  return reservations
}

export function generateTransactions(): Transaction[] {
  return Array.from({ length: 10 }, (_, i) => ({
    id: `TXN_${String(i + 1).padStart(5, '0')}`,
    type: getRandom(['reservation', 'refund', 'credit', 'chargeback']),
    amount: parseFloat((10 + random() * 490).toFixed(2)),
    date: new Date(Date.now() - rand(0, 30) * 24 * 60 * 60 * 1000),
    description: `Transaction ${i + 1}`,
    status: getRandom(['completed', 'pending', 'failed']),
  }))
}

export function generateAlerts(): Alert[] {
  return Array.from({ length: 10 }, (_, i) => ({
    id: `ALERT_${String(i + 1).padStart(5, '0')}`,
    type: getRandom(['dispute', 'failed_payment', 'chargeback', 'suspension', 'tax_alert']),
    severity: getRandom(['high', 'medium', 'low']),
    title: `Alert ${i + 1}`,
    description: `This is an alert requiring attention.`,
    createdAt: new Date(Date.now() - rand(0, 7) * 24 * 60 * 60 * 1000),
    resolved: random() > 0.6,
  }))
}

export function generateSupportTickets(users: User[], reservations: Reservation[]): SupportTicket[] {
  const categories: SupportTicket['category'][] = [
    'space_unavailable',
    'payment_error',
    'host_not_responding',
    'app_error',
    'other',
  ]
  const priorities: SupportTicket['priority'][] = ['high', 'medium', 'low']
  const statuses: SupportTicket['status'][] = ['open', 'in_progress', 'waiting_user', 'resolved']

  return Array.from({ length: 18 }, (_, i) => {
    const user = getRandom(users)
    const reservation = getRandom(reservations)
    const openedHoursAgo = rand(1, 72)
    return {
      id: `TKT_${String(i + 1).padStart(5, '0')}`,
      reservationId: reservation.id,
      userId: user.id,
      userName: user.name,
      category: getRandom(categories),
      priority: getRandom(priorities),
      assignedTo: getRandom(['Ana', 'Luis', 'Marta', 'Support Bot']),
      openedAt: new Date(Date.now() - openedHoursAgo * 60 * 60 * 1000),
      lastResponseAt: random() > 0.3 ? new Date(Date.now() - rand(0, 24) * 60 * 60 * 1000) : undefined,
      status: getRandom(statuses),
      subject: getRandom([
        'Space not available on arrival',
        'Payment charged twice',
        'Host response delayed',
        'App crash on checkout',
        'Need reservation change',
      ]),
      timeOpenHours: openedHoursAgo,
    }
  })
}

export function generateDisputes(reservations: Reservation[]): DisputeRecord[] {
  const statuses: DisputeRecord['status'][] = ['open', 'waiting_evidence', 'under_review', 'resolved']
  const outcomes: NonNullable<DisputeRecord['outcome']>[] = ['user', 'host', 'mutual', 'insurance']

  return reservations
    .filter((reservation) => reservation.status === 'disputed' || reservation.paymentStatus === 'failed' || random() > 0.97)
    .slice(0, 12)
    .map((reservation, i) => ({
      id: `DSP_${String(i + 1).padStart(5, '0')}`,
      reservationId: reservation.id,
      userName: reservation.userName,
      hostName: reservation.hostName,
      amountInQuestion: reservation.amount + (reservation.isOvertime ? reservation.overtimeAmount ?? 0 : 0),
      createdAt: new Date(Date.now() - rand(1, 14) * 24 * 60 * 60 * 1000),
      deadline: new Date(Date.now() + rand(1, 5) * 24 * 60 * 60 * 1000),
      status: getRandom(statuses),
      outcome: random() > 0.5 ? getRandom(outcomes) : undefined,
      reason: getRandom([
        'Space unavailable on arrival',
        'Damage claim after reservation',
        'Overtime charge disputed',
        'Payment reversal requested',
      ]),
    }))
}

export function generateComplianceInvoices(reservations: Reservation[]): ComplianceInvoice[] {
  return reservations.slice(0, 12).map((reservation, i) => ({
    id: `INV_${String(i + 1).padStart(5, '0')}`,
    ncf: `E${rand(10000000, 99999999)}`,
    date: reservation.startTime,
    amount: parseFloat(reservation.amount.toFixed(2)),
    taxAmount: parseFloat((reservation.amount * TAX_RATE).toFixed(2)),
    status: getRandom(['issued', 'pending', 'void']),
  }))
}

export function generateWithholdings(hosts: Host[]): WithholdingRecord[] {
  return hosts.slice(0, 10).map((host) => {
    const baseAmount = parseFloat((host.totalRevenueGenerated * 0.6).toFixed(2))
    return {
      hostName: host.name,
      baseAmount,
      incomeTax: parseFloat((baseAmount * 0.1).toFixed(2)),
      vat: parseFloat((baseAmount * TAX_RATE).toFixed(2)),
    }
  })
}

export function generateSecurityMetrics(): SecurityMetric[] {
  return [
    { label: 'API response time', value: 382, unit: 'ms', threshold: 500, severity: 'good' },
    { label: 'System error rate', value: 0.07, unit: '%', threshold: 0.1, severity: 'good' },
    { label: 'System uptime', value: 99.94, unit: '%', threshold: 99.9, severity: 'good' },
    { label: 'Unauthorized access attempts', value: 14, unit: 'attempts', threshold: 10, severity: 'warn' },
    { label: 'External integrations up', value: 5, unit: '/5', severity: 'good' },
  ]
}

export function generateAuditLogs(): AuditLogEntry[] {
  return Array.from({ length: 16 }, (_, i) => ({
    id: `AUD_${String(i + 1).padStart(5, '0')}`,
    adminName: getRandom(['Admin Ops', 'Finance Admin', 'Support Lead', 'Security Officer']),
    section: getRandom(['Dashboard', 'Users', 'Hosts', 'Spaces', 'Reservations', 'Finance']),
    action: getRandom(['Viewed records', 'Updated status', 'Exported CSV', 'Applied note', 'Reviewed alert']),
    ipAddress: `10.0.${rand(0, 255)}.${rand(1, 255)}`,
    createdAt: new Date(Date.now() - rand(0, 72) * 60 * 60 * 1000),
    details: getRandom([
      'Bulk review completed for pending accounts.',
      'Follow-up requested on dispute queue.',
      'Export generated for compliance audit.',
      'Security threshold reviewed.',
    ]),
  }))
}

export function generateOvertimeCards(reservations: Reservation[], users: User[], spaces: Space[]): OvertimeCard[] {
  const overtimeReservations = reservations.filter(r => r.isOvertime)
  return overtimeReservations.slice(0, 15).map((res, idx) => {
    const user = users.find(u => u.id === res.userId) || users[0]
    const space = spaces.find(s => s.id === res.spaceId) || spaces[0]
    return {
      id: `OTC_${String(idx + 1).padStart(5, '0')}`,
      reservationId: res.id,
      userId: res.userId,
      userName: user.name,
      spaceId: res.spaceId,
      spaceName: space.name,
      plateNumber: res.plateNumber,
      overtimeHours: res.overtimeHours || 0,
      overtimeMinutes: res.overtimeMinutes || 0,
      accumulatedAmount: res.overtimeAmount || 0,
      chargeStatus: (res.overtimeStatus as any) || 'pending',
      notificationsSent: rand(1, 5),
      lastNotification: new Date(Date.now() - rand(0, 2) * 24 * 60 * 60 * 1000),
      startTime: res.endTime,
    }
  })
}

export function generateSearchMetrics(): SearchMetric[] {
  return ZONES.map(zone => ({
    zone,
    searches: rand(50, 500),
    completedReservations: rand(10, 200),
    conversionRate: parseFloat((0.2 + random() * 0.6).toFixed(2)),
  }))
}

export function generateRevenueData(days = 30): RevenueData[] {
  return Array.from({ length: days + 1 }, (_, i) => {
    const date = new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000)
    const amount = 5000 + random() * 20000
    const taxAmount = amount * TAX_RATE
    const netAmount = amount - taxAmount - amount * PARKEALO_COMMISSION
    return { date, amount: parseFloat(amount.toFixed(2)), taxAmount: parseFloat(taxAmount.toFixed(2)), netAmount: parseFloat(netAmount.toFixed(2)) }
  })
}

export function generateDashboardMetrics(): DashboardMetrics {
  return {
    activeReservations: rand(50, 200),
    todayRevenue: parseFloat((5000 + random() * 20000).toFixed(2)),
    connectedUsers: rand(500, 5000),
    occupiedSpaces: rand(100, 500),
    totalUsers: 100,
    totalHosts: 50,
    totalSpaces: 200,
    totalReservations: 500,
    systemHealth: parseFloat((0.95 + random() * 0.05).toFixed(2)),
  }
}

export function generatePeriodKPIs(period: PeriodType = PeriodType.MONTH): PeriodKPIs {
  const periodScale =
    period === PeriodType.TODAY ? 0.08 : period === PeriodType.WEEK ? 0.22 : period === PeriodType.MONTH ? 1 : 11
  const completedReservations = Math.max(1, Math.round(rand(100, 1000) * periodScale))
  const cancelledReservations = Math.max(1, Math.round(rand(20, 200) * periodScale))
  return {
    completedReservations,
    cancelledReservations,
    cancelledBreakdown: {
      byUser: Math.floor(cancelledReservations * 0.6),
      byHost: Math.floor(cancelledReservations * 0.3),
      system: Math.floor(cancelledReservations * 0.1),
    },
    abandonedReservations: Math.max(1, Math.round(rand(10, 100) * periodScale)),
    totalGrossRevenue: (50000 + random() * 450000) * periodScale,
    parkealoNetRevenue: (30000 + random() * 270000) * periodScale,
    taxCollected: (10000 + random() * 90000) * periodScale,
    averageTicket: 20 + random() * 80,
    averageDuration: 2 + random() * 10,
  }
}

let users: User[] | null = null
let hosts: Host[] | null = null
let spaces: Space[] | null = null
let reservations: Reservation[] | null = null
let supportTickets: SupportTicket[] | null = null
let disputes: DisputeRecord[] | null = null
let invoices: ComplianceInvoice[] | null = null
let auditLogs: AuditLogEntry[] | null = null

export function getAllUsers() { if (!users) users = generateUsers(100); return users }
export function getAllHosts() { if (!hosts) hosts = generateHosts(50); return hosts }
export function getAllSpaces() { if (!spaces) { const h = getAllHosts(); spaces = generateSpaces(h, 200) } return spaces }
export function getAllReservations() { if (!reservations) { const u = getAllUsers(); const h = getAllHosts(); const s = getAllSpaces(); reservations = generateReservations(u, h, s, 500) } return reservations }
export function getLastTransactions() { return generateTransactions() }
export function getActiveAlerts() { return generateAlerts() }
export function getOvertimeCards() { return generateOvertimeCards(getAllReservations(), getAllUsers(), getAllSpaces()) }
export function getSupportTickets() { if (!supportTickets) supportTickets = generateSupportTickets(getAllUsers(), getAllReservations()); return supportTickets }
export function getDisputes() { if (!disputes) disputes = generateDisputes(getAllReservations()); return disputes }
export function getComplianceInvoices() { if (!invoices) invoices = generateComplianceInvoices(getAllReservations()); return invoices }
export function getWithholdings() { return generateWithholdings(getAllHosts()) }
export function getSecurityMetrics() { return generateSecurityMetrics() }
export function getAuditLogs() { if (!auditLogs) auditLogs = generateAuditLogs(); return auditLogs }
