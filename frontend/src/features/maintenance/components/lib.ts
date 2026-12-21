import type { AuthUser } from '@/lib/types/type'
import type { EditableStatus } from './constants'
import type { MaintenanceRecord } from './types'

export function formatLabel(value: string) {
  return value
    .replaceAll('_', ' ')
    .toLowerCase()
    .replace(/^\w/, (c) => c.toUpperCase())
}

export function formatDate(value: string | null) {
  if (!value) return 'Not scheduled'
  return new Intl.DateTimeFormat('en-PH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(value))
}

export function getInitials(firstName: string, lastName: string) {
  return `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase()
}

export function isClosed(status: string) {
  return status === 'COMPLETED' || status === 'CANCELLED'
}

export function isOverdue(record: MaintenanceRecord) {
  if (!record.scheduledAt || isClosed(record.status)) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return new Date(record.scheduledAt) < today
}

export function canAssign(user: AuthUser | null, record: MaintenanceRecord) {
  return user?.role === 'ADMIN' && !isClosed(record.status)
}

export function canUpdate(user: AuthUser | null, record: MaintenanceRecord) {
  if (!user || isClosed(record.status)) return false
  return (
    user.role === 'ADMIN' ||
    (user.role === 'IT_TECHNICIAN' && record.assignedToId === user.id)
  )
}

// Matches the backend rules: closed records can't change, and
// IN_PROGRESS can't go back to OPEN.
export function nextStatuses(current: string): EditableStatus[] {
  return current === 'OPEN'
    ? ['IN_PROGRESS', 'COMPLETED', 'CANCELLED']
    : ['COMPLETED', 'CANCELLED']
}