import { useState } from 'react'
import { Plus, Search, Users as UsersIcon } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { TablePagination } from '@/components/table-pagination'
import { useAuth } from '@/features/auth/use-auth'
import type { ManagedUser, UserFilters } from '@/lib/types/type'
import { useManagedUsers, useUpdateUserStatus } from './use-users'
import { CreateUserDialog } from './create-user-dialog'
import { EditUserDialog } from './edit-user-dialog'
import { getErrorMessage, useDebouncedValue } from './components/lib'
import { UsersTable } from './components/users-table'

export const Users = () => {
  const { user: currentUser } = useAuth()

  const [search, setSearch] = useState('')
  const [role, setRole] = useState('ALL')
  const [status, setStatus] = useState('ALL')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<ManagedUser | null>(null)

  // Wait until typing pauses before asking the server.
  const debouncedSearch = useDebouncedValue(search.trim(), 300)

  const { data, isLoading, isError, error } = useManagedUsers({
    search: debouncedSearch || undefined,
    role: role === 'ALL' ? undefined : (role as UserFilters['role']),
    isActive: status === 'ALL' ? undefined : status === 'ACTIVE',
    page,
    limit: pageSize,
  })
  const updateUserStatus = useUpdateUserStatus()

  const users = data?.data ?? []
  const meta = data?.meta
  const hasFilters = search !== '' || role !== 'ALL' || status !== 'ALL'

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }
  const handleRoleChange = (value: string) => {
    setRole(value)
    setPage(1)
  }
  const handleStatusChange = (value: string) => {
    setStatus(value)
    setPage(1)
  }
  const clearFilters = () => {
    setSearch('')
    setRole('ALL')
    setStatus('ALL')
    setPage(1)
  }

  const handleToggleStatus = (target: ManagedUser) => {
    if (target.isActive) {
      const confirmed = window.confirm(
        `Deactivate ${target.firstName} ${target.lastName}? They will no longer be able to sign in.`,
      )
      if (!confirmed) return
    }

    updateUserStatus.mutate(
      { id: target.id, isActive: !target.isActive },
      {
        onSuccess: () =>
          toast.success(
            target.isActive
              ? 'User deactivated successfully.'
              : 'User activated successfully.',
          ),
        onError: (err) =>
          toast.error(getErrorMessage(err, 'Failed to update user status.')),
      },
    )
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
            <div className="from-primary/25 to-primary/5 text-primary ring-primary/20 flex size-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br shadow-inner ring-1 ring-inset">
              <UsersIcon className="size-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight">
                  User management
                </h1>
                {meta && (
                  <span className="bg-muted text-muted-foreground rounded-full px-2.5 py-0.5 text-xs font-medium">
                    {meta.total} {meta.total === 1 ? 'user' : 'users'}
                  </span>
                )}
              </div>
              <p className="text-muted-foreground text-sm">
                Manage user accounts, roles, and account status.
              </p>
            </div>
          </div>

          <Button onClick={() => setIsCreateOpen(true)}>
            <Plus className="size-4" />
            Create user
          </Button>
        </div>
      </header>

      {/* Filters */}
      <div className="bg-card flex flex-col gap-3 rounded-2xl border p-4 shadow-sm lg:flex-row lg:items-center">
        <div className="relative lg:max-w-sm lg:flex-1">
          <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <Input
            placeholder="Search by name or email..."
            value={search}
            onChange={(event) => handleSearchChange(event.target.value)}
            className="pl-9"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Select
            value={role}
            onValueChange={(value) => {
              if (value !== null) handleRoleChange(value)
            }}
          >
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue placeholder="Role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Roles</SelectItem>
              <SelectItem value="ADMIN">Admin</SelectItem>
              <SelectItem value="IT_TECHNICIAN">IT Technician</SelectItem>
              <SelectItem value="EMPLOYEE">Employee</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={status}
            onValueChange={(value) => {
              if (value !== null) handleStatusChange(value)
            }}
          >
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Statuses</SelectItem>
              <SelectItem value="ACTIVE">Active</SelectItem>
              <SelectItem value="INACTIVE">Inactive</SelectItem>
            </SelectContent>
          </Select>

          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear filters
            </Button>
          )}
        </div>
      </div>

      <UsersTable
        users={users}
        currentUserId={currentUser?.id}
        isLoading={isLoading}
        isError={isError}
        errorMessage={error?.message}
        hasFilters={hasFilters}
        isUpdatingStatus={updateUserStatus.isPending}
        onEdit={setEditTarget}
        onToggleStatus={handleToggleStatus}
      />

      {meta && (
        <TablePagination
          page={meta.page}
          pageSize={pageSize}
          total={meta.total}
          itemLabel="users"
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPageSize(size)
            setPage(1)
          }}
        />
      )}

      {isCreateOpen && (
        <CreateUserDialog open onOpenChange={setIsCreateOpen} />
      )}

      {editTarget && (
        <EditUserDialog
          key={editTarget.id}
          user={editTarget}
          open
          onOpenChange={(open) => !open && setEditTarget(null)}
        />
      )}
    </div>
  )
}