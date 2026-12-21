import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatDistanceToNow, isToday, isYesterday } from 'date-fns'
import {
  Bell,
  BellOff,
  Check,
  CheckCheck,
  ChevronRight,
  CircleDot,
  RefreshCw,
  UserCheck,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import type { NotificationData } from '@/lib/types/type'

import {
  useNotifications,
  useUnreadNotificationCount,
  useMarkNotificationAsRead,
  useMarkAllNotificationsAsRead,
} from './hooks/useNotifications'

const typeConfig: Record<string, { icon: LucideIcon; tile: string }> = {
  TICKET_ASSIGNED: {
    icon: UserCheck,
    tile: 'bg-sky-500/10 text-sky-600 ring-sky-600/20 dark:text-sky-300',
  },
  TICKET_STATUS_CHANGED: {
    icon: RefreshCw,
    tile: 'bg-violet-500/10 text-violet-600 ring-violet-600/20 dark:text-violet-300',
  },
  MAINTENANCE_ASSIGNED: {
    icon: Wrench,
    tile: 'bg-amber-500/10 text-amber-600 ring-amber-600/20 dark:text-amber-300',
  },
  MAINTENANCE_STATUS_CHANGED: {
    icon: CircleDot,
    tile: 'bg-emerald-500/10 text-emerald-600 ring-emerald-600/20 dark:text-emerald-300',
  },
}

const fallbackConfig = {
  icon: Bell,
  tile: 'bg-muted text-muted-foreground ring-border',
}

function getGroup(dateString: string) {
  const date = new Date(dateString)
  if (isToday(date)) return 'Today'
  if (isYesterday(date)) return 'Yesterday'
  return 'Earlier'
}

const groupOrder = ['Today', 'Yesterday', 'Earlier']

function getInitials(firstName: string, lastName: string) {
  return `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase()
}

type Filter = 'all' | 'unread'

export const Notifications = () => {
  const navigate = useNavigate()
  const [filter, setFilter] = useState<Filter>('all')

  const { data: notifications = [], isLoading, isError } = useNotifications()
  const { data: unreadData } = useUnreadNotificationCount()
  const markAsRead = useMarkNotificationAsRead()
  const markAllAsRead = useMarkAllNotificationsAsRead()

  const unreadCount = unreadData?.count ?? 0

  const visible =
    filter === 'unread'
      ? notifications.filter((notification) => !notification.isRead)
      : notifications

  const groups = groupOrder
    .map((label) => ({
      label,
      items: visible.filter((n) => getGroup(n.createdAt) === label),
    }))
    .filter((group) => group.items.length > 0)

  const getLink = (notification: NotificationData) => {
    if (notification.ticket?.id) return `/tickets/${notification.ticket.id}`
    if (notification.maintenance?.id)
      return `/maintenance/${notification.maintenance.id}`
    return null
  }

  const handleOpen = (notification: NotificationData) => {
    if (!notification.isRead) markAsRead.mutate(notification.id)
    const link = getLink(notification)
    if (link) navigate(link)
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Hero */}
      <header className="bg-card relative overflow-hidden rounded-3xl border shadow-sm">
        <div className="from-primary via-primary/40 absolute inset-x-0 top-0 h-1 bg-linear-to-r to-transparent" />
        <div className="bg-primary/15 pointer-events-none absolute -top-24 -right-24 size-72 rounded-full blur-3xl" />
        <div className="from-primary/5 pointer-events-none absolute inset-0 bg-linear-to-br to-transparent" />

        <div className="relative flex flex-col gap-5 p-7 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="from-primary/25 to-primary/5 text-primary ring-primary/20 flex size-14 items-center justify-center rounded-2xl bg-linear-to-br shadow-inner ring-1 ring-inset">
                <Bell className="size-7" />
              </div>
              {unreadCount > 0 && (
                <span className="bg-primary text-primary-foreground ring-card absolute -top-1.5 -right-1.5 flex min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold ring-2">
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
              <p className="text-muted-foreground text-sm">
                {unreadCount > 0
                  ? `You have ${unreadCount} unread ${unreadCount === 1 ? 'notification' : 'notifications'}.`
                  : 'Stay updated on your tickets and maintenance activities.'}
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            onClick={() => markAllAsRead.mutate()}
            disabled={unreadCount === 0 || markAllAsRead.isPending}
          >
            <CheckCheck className="size-4" />
            {markAllAsRead.isPending ? 'Marking...' : 'Mark all as read'}
          </Button>
        </div>
      </header>

      {/* Filter tabs */}
      <div className="flex items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter notifications"
          className="bg-muted inline-flex rounded-xl p-1"
        >
          {(
            [
              { key: 'all', label: 'All', count: notifications.length },
              { key: 'unread', label: 'Unread', count: unreadCount },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={filter === tab.key}
              onClick={() => setFilter(tab.key)}
              className={cn(
                'flex items-center gap-2 rounded-lg px-4 py-1.5 text-sm font-medium transition-colors',
                filter === tab.key
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {tab.label}
              <span
                className={cn(
                  'rounded-full px-1.5 text-xs',
                  filter === tab.key && tab.key === 'unread' && tab.count > 0
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted-foreground/10',
                )}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {!isLoading && !isError && (
          <p className="text-muted-foreground hidden text-sm sm:block">
            Showing the latest {notifications.length}
          </p>
        )}
      </div>

      {/* List */}
      {isLoading ? (
        <div className="bg-card divide-y overflow-hidden rounded-2xl border shadow-sm">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex items-center gap-4 p-4">
              <Skeleton className="size-11 rounded-xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-4 w-2/3" />
              </div>
              <Skeleton className="hidden h-4 w-20 sm:block" />
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="bg-card text-destructive rounded-2xl border px-6 py-16 text-center text-sm shadow-sm">
          Failed to load notifications. Please try again.
        </div>
      ) : groups.length === 0 ? (
        <div className="bg-card flex flex-col items-center gap-3 rounded-2xl border px-6 py-16 text-center shadow-sm">
          <div className="bg-muted text-muted-foreground ring-border flex size-14 items-center justify-center rounded-2xl ring-1 ring-inset">
            {filter === 'unread' ? (
              <Check className="size-6" />
            ) : (
              <BellOff className="size-6" />
            )}
          </div>
          <div className="space-y-1">
            <p className="font-semibold">
              {filter === 'unread' ? "You're all caught up!" : 'No notifications yet'}
            </p>
            <p className="text-muted-foreground text-sm">
              {filter === 'unread'
                ? 'There is nothing unread right now.'
                : 'When something happens on your tickets or maintenance, it will show up here.'}
            </p>
          </div>
          {filter === 'unread' && notifications.length > 0 && (
            <Button variant="outline" size="sm" onClick={() => setFilter('all')}>
              View all notifications
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {groups.map((group) => (
            <section key={group.label} className="space-y-2.5">
              <h2 className="text-muted-foreground px-1 text-[11px] font-semibold tracking-wider uppercase">
                {group.label}
              </h2>

              <ul className="bg-card divide-y overflow-hidden rounded-2xl border shadow-sm">
                {group.items.map((notification) => {
                  const config = typeConfig[notification.type] ?? fallbackConfig
                  const Icon = config.icon
                  const link = getLink(notification)

                  return (
                    <li
                      key={notification.id}
                      className={cn(
                        'relative flex items-center transition-colors',
                        !notification.isRead && 'bg-primary/[0.03]',
                      )}
                    >
                      {!notification.isRead && (
                        <span className="bg-primary absolute inset-y-0 left-0 w-1" />
                      )}

                      <button
                        type="button"
                        onClick={() => handleOpen(notification)}
                        className="hover:bg-muted/40 focus-visible:ring-ring/50 flex min-w-0 flex-1 items-center gap-4 p-4 pl-5 text-left outline-none focus-visible:ring-[3px] focus-visible:ring-inset"
                      >
                        <div
                          className={cn(
                            'flex size-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset',
                            config.tile,
                          )}
                        >
                          <Icon className="size-5" />
                        </div>

                        <div className="min-w-0 flex-1 md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:items-center md:gap-6">
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex items-center gap-2">
                              <p
                                className={cn(
                                  'truncate text-sm',
                                  notification.isRead
                                    ? 'font-medium'
                                    : 'font-semibold',
                                )}
                              >
                                {notification.title}
                              </p>
                              {!notification.isRead && (
                                <span className="bg-primary size-2 shrink-0 rounded-full" />
                              )}
                            </div>
                            <p className="text-muted-foreground line-clamp-2 text-sm">
                              {notification.message}
                            </p>
                          </div>

                          <div className="mt-2 flex items-center gap-2 md:mt-0">
                            {notification.sender ? (
                              <>
                                <div className="from-primary/25 to-primary/5 text-primary ring-primary/20 flex size-7 shrink-0 items-center justify-center rounded-full bg-linear-to-br text-[10px] font-semibold ring-1 ring-inset">
                                  {getInitials(
                                    notification.sender.firstName,
                                    notification.sender.lastName,
                                  )}
                                </div>
                                <span className="text-muted-foreground truncate text-xs">
                                  {notification.sender.firstName}{' '}
                                  {notification.sender.lastName}
                                </span>
                              </>
                            ) : (
                              <span className="text-muted-foreground text-xs">
                                System
                              </span>
                            )}
                          </div>
                        </div>

                        <time
                          dateTime={notification.createdAt}
                          title={new Date(notification.createdAt).toLocaleString()}
                          className="text-muted-foreground hidden w-28 shrink-0 text-right text-xs sm:block"
                        >
                          {formatDistanceToNow(new Date(notification.createdAt), {
                            addSuffix: true,
                          })}
                        </time>

                        {link && (
                          <ChevronRight className="text-muted-foreground hidden size-4 shrink-0 sm:block" />
                        )}
                      </button>

                      {!notification.isRead && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="mr-3 shrink-0"
                          aria-label="Mark as read"
                          title="Mark as read"
                          onClick={() => markAsRead.mutate(notification.id)}
                          disabled={markAsRead.isPending}
                        >
                          <Check className="size-4" />
                        </Button>
                      )}
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}