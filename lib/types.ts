export interface User {
  id: string
  name: string
  email: string
  phone: string
  accountStatus: 'active' | 'suspended' | 'inactive' | 'blocked'
  joinedDate: Date
  totalReservations: number
  completedReservations: number
  averageRating: number
  credits: number
  chargebacksCount: number
  disputesCount: number
  registeredVehicles: number
  cancelledReservations: number
  totalCharges: number
  lastActivityDate: Date
  lastLoginIp?: string
  device?: string
  appVersion?: string
  underWatch?: boolean
  internalNote?: string
  idVerified?: boolean
}

export interface Host {
  id: string
  name: string
  email: string
  phone: string
  businessName?: string
  verificationStatus: 'pending' | 'verified' | 'rejected' | 'suspended' | 'premium'
  joinedDate: Date
  registeredSpaces: number
  totalRevenueGenerated: number
  totalPaymentsReceived: number
  averageRating: number
  cancellationsPenalties: number
  disputesReceived: number
  isPremium: boolean
  commissionPercentage: number
  withdrawalAccount?: string
  lastActivityDate: Date
  bankVerified?: boolean
  premiumStartedAt?: Date
  premiumRenewalDate?: Date
  internalNote?: string
  underReview?: boolean
}

export interface Space {
  id: string
  name: string
  address: string
  city: string
  zipCode: string
  lat: number
  lng: number
  hostId: string
  hostName: string
  spaceType: 'parking_lot' | 'garage' | 'street' | 'valet'
  capacity: number
  currentOccupancy: number
  hourlyRate: number
  dailyRate: number
  amenities: string[]
  photoCount: number
  verificationDate?: Date
  reportsCount: number
  incidentsCount: number
  averageRating: number
  completedReservations: number
  totalReviews: number
  status: 'active' | 'inactive' | 'under_review' | 'paused' | 'suspended' | 'deleted'
}

export interface Reservation {
  id: string
  confirmationNumber: string
  userId: string
  userName: string
  userAvatar?: string
  hostId: string
  hostName: string
  spaceId: string
  spaceName: string
  spacePhoto?: string
  startTime: Date
  endTime: Date
  actualEndTime?: Date
  status: 'confirmed' | 'active' | 'completed' | 'cancelled' | 'disputed' | 'no_show' | 'overtime'
  vehicleType: string
  plateNumber: string
  amount: number
  overtimeHours?: number
  overtimeMinutes?: number
  overtimeAmount?: number
  overtimeStatus?: 'pending' | 'charged' | 'error' | 'waived'
  paymentMethod: string
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded'
  userRating?: number
  hostRating?: number
  cancellationReason?: string
  isOvertime: boolean
}

export interface Transaction {
  id: string
  type: 'reservation' | 'refund' | 'credit' | 'chargeback'
  amount: number
  date: Date
  description: string
  status: 'completed' | 'pending' | 'failed'
}

export interface Alert {
  id: string
  type: 'dispute' | 'failed_payment' | 'chargeback' | 'suspension' | 'tax_alert'
  severity: 'high' | 'medium' | 'low'
  title: string
  description: string
  createdAt: Date
  resolved: boolean
}

export interface OvertimeCard {
  id: string
  reservationId: string
  userId: string
  userName: string
  spaceId: string
  spaceName: string
  plateNumber: string
  overtimeHours: number
  overtimeMinutes: number
  accumulatedAmount: number
  chargeStatus: 'pending' | 'charged' | 'error' | 'waived'
  notificationsSent: number
  lastNotification?: Date
  startTime: Date
}

export interface SupportTicket {
  id: string
  reservationId?: string
  userId: string
  userName: string
  category: 'space_unavailable' | 'payment_error' | 'host_not_responding' | 'app_error' | 'other'
  priority: 'high' | 'medium' | 'low'
  assignedTo: string
  openedAt: Date
  lastResponseAt?: Date
  status: 'open' | 'in_progress' | 'waiting_user' | 'resolved'
  subject: string
  timeOpenHours: number
}

export interface DisputeRecord {
  id: string
  reservationId: string
  userName: string
  hostName: string
  amountInQuestion: number
  createdAt: Date
  deadline: Date
  status: 'open' | 'waiting_evidence' | 'under_review' | 'resolved'
  outcome?: 'user' | 'host' | 'mutual' | 'insurance'
  reason: string
}

export interface ComplianceInvoice {
  id: string
  ncf: string
  date: Date
  amount: number
  taxAmount: number
  status: 'issued' | 'pending' | 'void'
}

export interface WithholdingRecord {
  hostName: string
  baseAmount: number
  incomeTax: number
  vat: number
}

export interface SecurityMetric {
  label: string
  value: number
  unit: string
  threshold?: number
  severity?: 'good' | 'warn' | 'critical'
}

export interface AuditLogEntry {
  id: string
  adminName: string
  section: string
  action: string
  ipAddress: string
  createdAt: Date
  details: string
}

export enum PeriodType {
  TODAY = 'today',
  WEEK = 'week',
  MONTH = 'month',
  YEAR = 'year',
}

export interface PeriodKPIs {
  completedReservations: number
  cancelledReservations: number
  cancelledBreakdown: { byUser: number; byHost: number; system: number }
  abandonedReservations: number
  totalGrossRevenue: number
  parkealoNetRevenue: number
  taxCollected: number
  averageTicket: number
  averageDuration: number
}

export interface SearchMetric {
  zone: string
  searches: number
  completedReservations: number
  conversionRate: number
}

export interface RevenueData {
  date: Date
  amount: number
  netAmount: number
  taxAmount: number
}

export interface DashboardMetrics {
  activeReservations: number
  todayRevenue: number
  connectedUsers: number
  occupiedSpaces: number
  totalUsers: number
  totalHosts: number
  totalSpaces: number
  totalReservations: number
  systemHealth: number
}
