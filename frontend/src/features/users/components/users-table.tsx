import { MoreHorizontal, Pencil, UserCheck, UserX } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import type { ManagedUser } from '@/lib/types/type'
import { ActiveBadge, RoleBadge, UserAvatar } from './ui'

const COLUMN_COUNT = 4

export function UsersTable({
  users,
  currentUserId,
  isLoading,
  isError,
  errorMessage,
  hasFilters,
  isUpdatingStatus,
  onEdit,
  onToggleStatus,
}: {
  users: ManagedUser[]
  currentUserId?: number
  isLoading: boolean
  isError: boolean
  errorMessage?: string
  hasFilters: boolean
  isUpdatingStatus: boolean
  onEdit: (user: ManagedUser) => void
  onToggleStatus: (user: ManagedUser) => void
}) {
  return (
    <div className="bg-card overflow-hidden rounded-2xl border shadow-sm">
      <table className="w-full table-fixed text-sm">
        <colgroup>
          <col className="w-[46%] md:w-[40%]" />
          <col className="w-[30%] md:w-[24%]" />
          <col className="hidden md:table-column md:w-[26%]" />
          <col className="w-14" />
        </colgroup>

        <thead className="bg-muted/50 text-muted-foreground border-b text-xs tracking-wide uppercase">
          <tr className="text-left">
            <th className="px-4 py-3 font-medium">User</th>
            <th className="px-4 py-3 font-medium">Role</th>
            <th className="hidden px-4 py-3 font-medium md:table-cell">Status</th>
            <th className="px-4 py-3">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {isLoading &&
            Array.from({ length: 6 }).map((_, i) => (
              <tr key={i}>
                <td colSpan={COLUMN_COUNT} className="px-4 py-4">
                  <div className="bg-muted h-8 w-full animate-pulse rounded" />
                </td>
              </tr>
            ))}

          {isError && (
            <tr>
              <td
                colSpan={COLUMN_COUNT}
                className="text-destructive px-4 py-12 text-center"
              >
                Failed to load users{errorMessage ? `: ${errorMessage}` : '.'}
              </td>
            </tr>
          )}

          {!isLoading && !isError && users.length === 0 && (
            <tr>
              <td
                colSpan={COLUMN_COUNT}
                className="text-muted-foreground px-4 py-12 text-center"
              >
                {hasFilters ? 'No users match your filters.' : 'No users found.'}
              </td>
            </tr>
          )}

          {users.map((user) => {
            const isSelf = user.id === currentUserId

            return (
              <tr
                key={user.id}
                className={cn(
                  'hover:bg-muted/40 transition-colors',
                  !user.isActive && 'opacity-70',
                )}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <UserAvatar
                      firstName={user.firstName}
                      lastName={user.lastName}
                      muted={!user.isActive}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-medium">
                          {user.firstName} {user.lastName}
                        </span>
                        {isSelf && (
                          <span className="bg-primary/10 text-primary shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase">
                            You
                          </span>
                        )}
                      </div>
                      <div className="text-muted-foreground truncate text-xs">
                        {user.email}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3">
                  <RoleBadge value={user.role} />
                </td>

                <td className="hidden px-4 py-3 md:table-cell">
                  <ActiveBadge isActive={user.isActive} />
                </td>

                <td className="px-2 py-3 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      aria-label={`Actions for ${user.firstName} ${user.lastName}`}
                      className="text-muted-foreground hover:bg-muted hover:text-foreground inline-flex size-8 items-center justify-center rounded-md transition-colors"
                    >
                      <MoreHorizontal className="size-4" />
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem onClick={() => onEdit(user)}>
                        <Pencil />
                        Edit user
                      </DropdownMenuItem>

                      <DropdownMenuSeparator />

                      <DropdownMenuItem
                        variant={user.isActive ? 'destructive' : 'default'}
                        disabled={isSelf || isUpdatingStatus}
                        onClick={() => onToggleStatus(user)}
                      >
                        {user.isActive ? <UserX /> : <UserCheck />}
                        {user.isActive ? 'Deactivate' : 'Activate'}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}