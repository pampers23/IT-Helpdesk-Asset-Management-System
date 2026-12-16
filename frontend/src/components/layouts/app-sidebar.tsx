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
} from 'lucide-react'

const navItems = [
  { title: 'Dashboard', url: '#', icon: LayoutDashboard },
  { title: 'Tickets', url: '#', icon: Ticket },
  { title: 'Assets', url: '#', icon: Package },
  { title: 'Maintenance', url: '#', icon: Wrench },
  { title: 'Notifications', url: '#', icon: Bell },
  { title: 'Reports', url: '#', icon: BarChart3 },
]

export function AppSidebar() {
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
            {navItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton render={<a href={item.url} />}>
                  <item.icon />
                  <span>{item.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="px-2 py-1.5 text-sm">
          <p className="font-medium">User Name</p>
          <p className="text-muted-foreground text-xs">user@example.com</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}