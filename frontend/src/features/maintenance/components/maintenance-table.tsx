import {
  CalendarClock,
  Eye,
  MoreHorizontal,
  UserCog,
  Wrench,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import type { AuthUser } from '@/lib/types/type'
import { canAssign, canUpdate, formatDate, formatLabel, isOverdue } from './lib'
import { Avatar, StatusBadge } from './ui'
import type { MaintenanceRecord } from './types'

const COLUMN_COUNT = 6

export function MaintenanceTable({
  records,
  user,
  isLoading,
  isError,
  hasFilters,
  onAssign,
  onUpdate,
}: {
  records: MaintenanceRecord[]
  user: AuthUser | null
  isLoading: boolean
  isError: boolean
  hasFilters: boolean
  onAssign: (record: MaintenanceRecord) => void
  onUpdate: (record: MaintenanceRecord) => void
}) {
  const navigate = useNavigate()

  return (
    <div className="bg-card overflow-hidden rounded-2xl border shadow-sm">
      <table className="w-full table-fixed text-sm">
        <colgroup>
          <col className="w-[34%] xl:w-[26%]" />
          <col className="hidden xl:table-column xl:w-[22%]" />
          <col className="hidden md:table-column md:w-[20%]" />
          <col className="w-[28%] md:w-[18%]" />
          <col className="w-[26%] md:w-[16%]" />
          <col className="w-14" />
        </colgroup>

        <thead className="bg-muted/50 text-muted-foreground border-b text-xs tracking-wide uppercase">
          <tr className="text-left">
            <th className="px-4 py-3 font-medium">Asset</th>
            <th className="hidden px-4 py-3 font-medium xl:table-cell">
              Description
            </th>
            <th className="hidden px-4 py-3 font-medium md:table-cell">
              Assigned to
            </th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Scheduled</th>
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
                  <div className="bg-muted h-5 w-full animate-pulse rounded" />
                </td>
              </tr>
            ))}

          {isError && (
            <tr>
              <td
                colSpan={COLUMN_COUNT}
                className="text-destructive px-4 py-12 text-center"
              >
                Failed to load maintenance records.
              </td>
            </tr>
          )}

          {!isLoading && !isError && records.length === 0 && (
            <tr>
              <td
                colSpan={COLUMN_COUNT}
                className="text-muted-foreground px-4 py-12 text-center"
              >
                {hasFilters
                  ? 'No maintenance records match your filters.'
                  : 'No maintenance records found.'}
              </td>
            </tr>
          )}

          {records.map((record) => {
            const showAssign = canAssign(user, record)
            const showUpdate = canUpdate(user, record)
            const overdue = isOverdue(record)

            return (
              <tr
                key={record.id}
                onClick={() => navigate(`/maintenance/${record.id}`)}
                className="hover:bg-muted/40 cursor-pointer transition-colors"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-muted text-muted-foreground ring-border flex size-9 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset">
                      <Wrench className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate font-medium">
                        {record.asset.name}
                      </div>
                      <div className="text-muted-foreground truncate text-xs">
                        <span className="font-mono">{record.asset.assetTag}</span>
                        {' · '}
                        {formatLabel(record.type)}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="hidden px-4 py-3 xl:table-cell">
                  <p
                    className="text-muted-foreground truncate"
                    title={record.description}
                  >
                    {record.description}
                  </p>
                </td>

                <td className="hidden px-4 py-3 md:table-cell">
                  {record.assignedTo ? (
                    <div className="flex items-center gap-2">
                      <Avatar
                        firstName={record.assignedTo.firstName}
                        lastName={record.assignedTo.lastName}
                        className="size-7 text-[10px]"
                      />
                      <span className="min-w-0 text-xs leading-tight wrap-break-word">
                        {record.assignedTo.firstName}{' '}
                        {record.assignedTo.lastName}
                      </span>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">Unassigned</span>
                  )}
                </td>

                <td className="px-4 py-3">
                  <StatusBadge value={record.status} />
                </td>

                <td className="px-4 py-3">
                  <div
                    className={cn(
                      'flex items-start gap-1.5 text-xs leading-tight',
                      overdue
                        ? 'text-destructive font-medium'
                        : 'text-muted-foreground',
                    )}
                  >
                    <CalendarClock className="mt-px size-3.5 shrink-0" />
                    <span className="min-w-0 wrap-break-word">
                      {formatDate(record.scheduledAt)}
                    </span>
                  </div>
                  {overdue && (
                    <span className="bg-destructive/10 text-destructive mt-1 inline-block rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase">
                      Overdue
                    </span>
                  )}
                </td>

                {/* Stops menu clicks from also opening the row */}
                <td
                  className="px-2 py-3 text-right"
                  onClick={(event) => event.stopPropagation()}
                >
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      aria-label="Row actions"
                      className="text-muted-foreground hover:bg-muted hover:text-foreground inline-flex size-8 items-center justify-center rounded-md transition-colors"
                    >
                      <MoreHorizontal className="size-4" />
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem
                        onClick={() => navigate(`/maintenance/${record.id}`)}
                      >
                        <Eye />
                        View details
                      </DropdownMenuItem>

                      {(showUpdate || showAssign) && <DropdownMenuSeparator />}

                      {showUpdate && (
                        <DropdownMenuItem onClick={() => onUpdate(record)}>
                          <Wrench />
                          Update status
                        </DropdownMenuItem>
                      )}

                      {showAssign && (
                        <DropdownMenuItem onClick={() => onAssign(record)}>
                          <UserCog />
                          {record.assignedTo ? 'Reassign' : 'Assign technician'}
                        </DropdownMenuItem>
                      )}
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