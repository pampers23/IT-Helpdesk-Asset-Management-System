import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from '@/components/layouts/layout'
import { Dashboard } from '@/features/dashboard/dashboard'
import { Tickets } from '@/features/tickets/tickets'
import { Assets } from '@/features/assets/assets'
import { Maintenance } from '@/features/maintenance/maintenance'
import { Notifications } from '@/features/notifications/notifications'
import { Reports } from '@/features/reports/reports'
import { AuthProvider } from '@/features/auth/auth-context'
import { ProtectedRoute } from '@/features/auth/protected-route'
import { Login } from '@/features/auth/login'
import { TicketDetails } from '@/features/tickets/ticket-details'
import { CreateTicketForm } from '@/features/tickets/create-ticket-form'
import { AssetDetails } from '@/features/assets/asset-details'
import { CreateAssetForm } from '@/features/assets/create-asset-form'
import { EditAssetForm } from '@/features/assets/edit-asset-form'
import { Toaster } from '@/components/ui/sonner'
import { MaintenanceDetails } from '@/features/maintenance/maintenance-details'
import { AdminRoute } from '@/features/auth/admin-route'
import { Users } from './features/users/users'

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    element: <ProtectedRoute />,

    children: [
      {
        path: '/',
        element: <Layout />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: 'tickets', element: <Tickets /> },
          { path: 'assets', element: <Assets /> },
          { path: 'maintenance', element: <Maintenance /> },
          { path: 'notifications', element: <Notifications /> },
          { path: 'reports', element: <Reports /> },
          { path: 'tickets/:id', element: <TicketDetails /> },
          { path: 'tickets/create', element: <CreateTicketForm /> },
          { path: 'assets/:id', element: <AssetDetails /> },
          { path: 'assets/create', element: <CreateAssetForm /> },
          {
            path: 'assets/:id/edit',
            element: <EditAssetForm />,
          },
          { path: 'maintenance/:id', element: <MaintenanceDetails /> },
          {
            element: <AdminRoute />,
            children: [
              { path: 'users', element: <Users /> },
            ],
          },
        ],
      },
    ],
  },
])

export default function App() {
  return (
    <AuthProvider>
      <Toaster />
      <RouterProvider router={router} />
    </AuthProvider>
  )
}