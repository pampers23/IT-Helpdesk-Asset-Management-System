import { api } from '@/lib/api'
import type {
  NotificationData,
  UnreadNotificationCount,
} from '@/lib/types/type'

export const getNotifications = async (): Promise<NotificationData[]> => {
  const { data } = await api.get<NotificationData[]>('/notifications')
  return data
}

export const getUnreadCount = async (): Promise<UnreadNotificationCount> => {
  const { data } = await api.get<UnreadNotificationCount>('/notifications/unread-count')
  return data
}

export const markNotificationAsRead = async (id: number): Promise<NotificationData> => {
  const { data } = await api.patch<NotificationData>(`/notifications/${id}/read`)
  return data
}

export const markAllNotificationsAsRead = async (): Promise<{ count: number }> => {
  const { data } = await api.patch<{ count: number }>('/notifications/read-all')
  return data
}