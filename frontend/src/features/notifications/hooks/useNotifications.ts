import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'

import {
  getNotifications,
  getUnreadCount,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} from '../api/notification.api'

import type {
  NotificationData,
  UnreadNotificationCount,
} from '@/lib/types/type'

export const notificationKeys = {
  all: ['notifications'] as const,
  unreadCount: ['notifications', 'unread-count'] as const,
}

export const useNotifications = () => {
  return useQuery<NotificationData[]>({
    queryKey: notificationKeys.all,
    queryFn: getNotifications,
  })
}

export const useUnreadNotificationCount = () => {
  return useQuery<UnreadNotificationCount>({
    queryKey: notificationKeys.unreadCount,
    queryFn: getUnreadCount,
  })
}

export const useMarkNotificationAsRead = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: markNotificationAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: notificationKeys.all,
      })
      queryClient.invalidateQueries({
        queryKey: notificationKeys.unreadCount,
      })
    },
  })
}

export const useMarkAllNotificationsAsRead = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: markAllNotificationsAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: notificationKeys.all,
      })
      queryClient.invalidateQueries({
        queryKey: notificationKeys.unreadCount,
      })
    },
  })
}