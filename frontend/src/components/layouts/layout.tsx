
import { Outlet, useLocation, Link } from 'react-router-dom'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '../ui/sidebar'
import { AppSidebar } from './app-sidebar'
import {
  UserRound,
  ChevronDown,
  LogOut,
  Bell,
} from 'lucide-react'
import { useAuth } from '@/features/auth/use-auth'
import { useUnreadNotificationCount } from '@/features/notifications/hooks/useNotifications'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function Layout() {
  const { logout, user } = useAuth()
  const location = useLocation()

  const { data: unreadData } = useUnreadNotificationCount()
  const unreadCount = unreadData?.count ?? 0

  const pageTitles: Record<string, string> = {
    '/': 'Dashboard',
    '/tickets': 'Tickets',
    '/assets': 'Assets',
    '/maintenance': 'Maintenance',
    '/notifications': 'Notifications',
    '/reports': 'Reports',
  }

  const pageTitle = pageTitles[location.pathname] ?? 'ResolveIT'

  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset>
        <header className="flex h-16 items-center gap-4 border-b px-6">
          <SidebarTrigger />

          <h1 className="text-lg font-semibold">{pageTitle}</h1>

          <div className="ml-auto flex items-center gap-3">
            <Link
              to="/notifications"
              aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
              className="relative flex size-9 items-center justify-center rounded-md hover:bg-accent"
            >
              <Bell className="size-5" />

              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-white">
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent">
                <UserRound className="size-4" />
                <span>
                  {user?.firstName} {user?.lastName}
                </span>
                <ChevronDown className="size-4" />
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    <div className="flex flex-col gap-1">
                      <span>
                        {user?.firstName} {user?.lastName}
                      </span>
                      <span className="text-xs font-normal text-muted-foreground">
                        {user?.email}
                      </span>
                    </div>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuItem disabled>
                  <UserRound />
                  {user?.role?.replace('_', ' ')}
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  variant="destructive"
                  onClick={logout}
                >
                  <LogOut />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
