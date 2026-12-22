export type AuthUser = {
  id: number,
  email: string,
  firstName: string,
  lastName: string,
  role: 'ADMIN' | 'IT_TECHNICIAN' | 'EMPLOYEE',
  isActive: boolean,
}

export type LoginResponse = {
  access_token: string,
  user: AuthUser,
}


export interface DashboardSummary {
  tickets: {
    total: number
    byStatus: Record<string, number>
    byPriority: Record<string, number>
  }

  assets: {
    total: number
    byStatus: Record<string, number>
  }

  maintenance: {
    total: number
    byStatus: Record<string, number>
  }

  recentTicketActivity: {
    id: number
    action: string
    previousStatus: string | null
    newStatus: string | null
    previousAssignedToId: number | null
    newAssignedToId: number | null
    createdAt: string
    performedBy: {
      id: number
      firstName: string
      lastName: string
      email: string
    }
    ticket: {
      id: number
      title: string
    }
  }[]
}


export interface TicketUser {
  id: number
  firstName: string
  lastName: string
  email: string
  role: string
}

export interface TicketAsset {
  id: number
  assetTag: string
  name: string
  category: string
  status: string
  condition: string
  brand: string | null
  model: string | null
  serialNumber: string | null
}

export interface Ticket {
  id: number
  title: string
  description: string
  category: string
  priority: string
  status: string
  createdBy: TicketUser
  assignedTo: TicketUser | null
  asset: TicketAsset | null
  createdAt: string
  updatedAt: string
}

export interface TicketListResponse {
  data: Ticket[]
  meta: {
    total: number
    currentPage: number
    limit: number
    totalPages: number
  }
}

export interface TicketFilters {
  status?: string
  priority?: string
  category?: string
  search?: string
  page?: number
  limit?: number
  sortBy?: 'createdAt' | 'priority' | 'status'
  sortOrder?: 'asc' | 'desc'
}

export interface TicketHistoryUser {
  id: number
  firstName: string
  lastName: string
  email: string
  role: string
}

export interface TicketHistory {
  id: number
  action: 'CREATED' | 'ASSIGNED' | 'STATUS_CHANGED'
  previousStatus: string | null
  newStatus: string | null
  previousAssignedToId: number | null
  newAssignedToId: number | null
  performedBy: TicketHistoryUser
  createdAt: string
}

export interface AssetUser {
  id: number
  firstName: string
  lastName: string
  email: string
}

export interface Asset {
  id: number
  assetTag: string
  name: string
  description: string | null
  category: string
  serialNumber: string | null
  brand: string | null
  model: string | null
  status: string
  condition: string
  createdAt: string
  updatedAt: string
  assignedTo: AssetUser | null
}

export interface AssetDetails extends Asset {
  assignedToId: number | null
}

export interface AssetHistoryUser {
  id: number
  firstName: string
  lastName: string
  email: string
}

export interface AssetHistory {
  id: number
  action: string
  assetId: number
  employeeId: number | null
  performedById: number
  previousStatus: string | null
  newStatus: string | null
  createdAt: string
  employee: AssetHistoryUser | null
  performedBy: AssetHistoryUser
}

export interface CreateAssetPayload {
  assetTag: string
  name: string
  description?: string
  category: string
  serialNumber?: string
  brand?: string
  model?: string
  condition: string
}

export interface UpdateAssetPayload {
  assetTag: string
  name: string
  description?: string
  category: string
  serialNumber?: string
  brand?: string
  model?: string
  condition: string
}

export interface MaintenanceUser {
  id: number
  firstName: string
  lastName: string
}

export interface MaintenanceAsset {
  id: number
  assetTag: string
  name: string
  category: string
}

export interface MaintenanceRecord {
  id: number
  assetId: number
  reportedById: number
  assignedToId: number | null
  type: string
  status: 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  description: string
  resolutionNotes: string | null
  scheduledAt: string | null
  completedAt: string | null
  createdAt: string
  updatedAt: string
  asset: MaintenanceAsset
  reportedBy: MaintenanceUser
  assignedTo: MaintenanceUser | null
}


export interface MaintenanceHistory {
  id: number
  maintenanceId: number
  action: 'CREATED' | 'ASSIGNED' | 'STATUS_CHANGED'
  previousStatus: string | null
  newStatus: string | null
  previousAssignedToId: number | null
  newAssignedToId: number | null
  performedById: number
  createdAt: string
  performedBy: {
    id: number
    firstName: string
    lastName: string
    email: string
  }
}

export interface MaintenanceHistory {
  id: number
  maintenanceId: number
  action: 'CREATED' | 'ASSIGNED' | 'STATUS_CHANGED'
  previousStatus: string | null
  newStatus: string | null
  previousAssignedToId: number | null
  newAssignedToId: number | null
  performedById: number
  createdAt: string

  performedBy: {
    id: number
    firstName: string
    lastName: string
    email: string
  }

  previousAssignedTo: {
    id: number
    firstName: string
    lastName: string
  } | null

  newAssignedTo: {
    id: number
    firstName: string
    lastName: string
  } | null
}


export type TicketReportStatus =
  | 'OPEN'
  | 'IN_PROGRESS'
  | 'RESOLVED'
  | 'CLOSED'

export type TicketReportPriority =
  | 'LOW'
  | 'MEDIUM'
  | 'HIGH'
  | 'CRITICAL'

export type TicketReportCategory =
  | 'HARDWARE'
  | 'SOFTWARE'
  | 'NETWORK'
  | 'SECURITY'
  | 'OTHER'

export interface TicketStatistics {
  totalTickets: number
  byStatus: Record<TicketReportStatus, number>
  byPriority: Record<TicketReportPriority, number>
  byCategory: Record<TicketReportCategory, number>
}

export type AssetReportCategory =
  | 'LAPTOP'
  | 'DESKTOP'
  | 'MONITOR'
  | 'PRINTER'
  | 'NETWORK_DEVICE'
  | 'PERIPHERAL'
  | 'OTHER'

export type AssetReportStatus =
  | 'AVAILABLE'
  | 'ASSIGNED'
  | 'MAINTENANCE'
  | 'RETIRED'

export type AssetReportCondition =
  | 'NEW'
  | 'GOOD'
  | 'FAIR'
  | 'POOR'
  | 'DAMAGED'

export interface AssetStatistics {
  totalAssets: number
  byCategory: Record<AssetReportCategory, number>
  byStatus: Record<AssetReportStatus, number>
  byCondition: Record<AssetReportCondition, number>
}

export type MaintenanceReportStatus =
  | 'OPEN'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'CANCELLED'

export type MaintenanceReportType =
  | 'REPAIR'
  | 'INSPECTION'
  | 'PREVENTIVE'

export interface MaintenanceTechnicianStatistics {
  technicianId: number | null
  technicianName: string
  totalMaintenance: number
}

export interface MaintenanceStatistics {
  totalMaintenance: number
  byStatus: Record<MaintenanceReportStatus, number>
  byType: Record<MaintenanceReportType, number>
  byTechnician: MaintenanceTechnicianStatistics[]
}

export type NotificationType =
  | 'TICKET_ASSIGNED'
  | 'TICKET_STATUS_CHANGED'
  | 'MAINTENANCE_ASSIGNED'
  | 'MAINTENANCE_STATUS_CHANGED'

export interface NotificationData {
  id: number
  type: NotificationType
  title: string
  message: string
  isRead: boolean
  createdAt: string
  sender: {
    firstName: string
    lastName: string
  } | null
  ticket: {
    id: number
    title: string
  } | null
  maintenance: {
    id: number
    type: string
  } | null
}

export interface UnreadNotificationCount {
  count: number
}

export interface ManagedUser extends AuthUser {
  createdAt: string
  updatedAt: string
}

export interface UserFilters {
  search?: string
  role?: 'ADMIN' | 'IT_TECHNICIAN' | 'EMPLOYEE'
  isActive?: boolean
  page?: number
  limit?: number
}

export interface UserListResponse {
  data: ManagedUser[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export interface CreateUserPayload {
  firstName: string
  lastName: string
  email: string
  password: string
  role: ManagedUser['role']
}

export interface UpdateUserPayload {
  firstName?: string
  lastName?: string
  email?: string
  role?: ManagedUser['role']
}