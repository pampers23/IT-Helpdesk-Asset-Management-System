import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import {
  BarChart3,
  Bell,
  LayoutDashboard,
  LifeBuoy,
  Package,
  Ticket,
  Wrench,
  Users,
} from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '@/features/auth/use-auth'
import type { AuthUser } from '@/lib/types/type'
import type { LucideIcon } from 'lucide-react'

type NavItem = {
  title: string
  url: string
  icon: LucideIcon
  roles: AuthUser['role'][]
}

const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    url: '/',
    icon: LayoutDashboard,
    roles: ['ADMIN', 'IT_TECHNICIAN'],
  },
  {
    title: 'Tickets',
    url: '/tickets',
    icon: Ticket,
    roles: ['ADMIN', 'IT_TECHNICIAN', 'EMPLOYEE'],
  },
  {
    title: 'Assets',
    url: '/assets',
    icon: Package,
    roles: ['ADMIN', 'IT_TECHNICIAN', 'EMPLOYEE'],
  },
  {
    title: 'Maintenance',
    url: '/maintenance',
    icon: Wrench,
    roles: ['ADMIN', 'IT_TECHNICIAN'],
  },
  {
    title: 'Notifications',
    url: '/notifications',
    icon: Bell,
    roles: ['ADMIN', 'IT_TECHNICIAN', 'EMPLOYEE'],
  },
  {
    title: 'Reports',
    url: '/reports',
    icon: BarChart3,
    roles: ['ADMIN', 'IT_TECHNICIAN'],
  },
  {
    title: 'Users',
    url: '/users',
    icon: Users,
    roles: ['ADMIN'],
  },
]

export function AppSidebar() {

  const location = useLocation()

  const { user } = useAuth()

  const visibleNavItems = navItems.filter((item) =>
    user ? item.roles.includes(user.role) : false,
  )

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-1.5">
          <LifeBuoy className="size-5" />
          <span className="text-lg font-semibold">ResolveIT</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarMenu>
           {visibleNavItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  isActive={
                    item.url === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(item.url)
                  }
                  render={<NavLink to={item.url} end={item.url === '/'} />}
                >
                  <item.icon />
                  <span>{item.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="px-2 py-2 text-sm">
          <p className="font-medium">
            {user ? `${user.firstName} ${user.lastName}` : 'Loading user...'}
          </p>

          <p className="text-muted-foreground text-xs">
            {user?.email}
          </p>

          <p className="text-muted-foreground text-xs">
            {user?.role?.replace('_', ' ')}
          </p>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}