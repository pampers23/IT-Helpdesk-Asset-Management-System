import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRight, Search, UserRound } from 'lucide-react'
import { useTickets } from './use-tickets'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useAuth } from '@/features/auth/use-auth'

const statusStyles: Record<string, { badge: string; dot: string }> = {
  OPEN: {
    badge: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
    dot: 'bg-blue-500',
  },
  IN_PROGRESS: {
    badge: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
    dot: 'bg-amber-500',
  },
  RESOLVED: {
    badge: 'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300',
    dot: 'bg-green-500',
  },
  CLOSED: {
    badge: 'bg-muted text-muted-foreground',
    dot: 'bg-gray-400',
  },
}

const priorityStyles: Record<string, { badge: string; dot: string }> = {
  LOW: { badge: 'bg-muted text-muted-foreground', dot: 'bg-gray-400' },
  MEDIUM: {
    badge: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
    dot: 'bg-blue-500',
  },
  HIGH: {
    badge: 'bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
    dot: 'bg-orange-500',
  },
  CRITICAL: {
    badge: 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300',
    dot: 'bg-red-500',
  },
}

function formatLabel(value: string) {
  return value
    .replaceAll('_', ' ')
    .toLowerCase()
    .replace(/^\w/, (c) => c.toUpperCase())
}

function StyledBadge({
  value,
  styles,
}: {
  value: string
  styles: Record<string, { badge: string; dot: string }>
}) {
  const style = styles[value] ?? styles.LOW ?? { badge: '', dot: 'bg-gray-400' }
  return (
    <Badge
      variant="secondary"
      className={cn('gap-1.5 rounded-full border-0 font-medium', style.badge)}
    >
      <span className={cn('size-1.5 rounded-full', style.dot)} />
      {formatLabel(value)}
    </Badge>
  )
}

function Assignee({
  user,
}: {
  user: { firstName: string; lastName: string } | null
}) {
  if (!user) {
    return (
      <div className="text-muted-foreground flex items-center gap-2">
        <div className="bg-muted flex size-7 items-center justify-center rounded-full">
          <UserRound className="size-3.5" />
        </div>
        <span className="text-sm">Unassigned</span>
      </div>
    )
  }

  const initials = `${user.firstName[0] ?? ''}${user.lastName[0] ?? ''}`.toUpperCase()

  return (
    <div className="flex items-center gap-2">
      <div className="bg-primary/10 text-primary flex size-7 items-center justify-center rounded-full text-xs font-medium">
        {initials}
      </div>
      <span className="text-sm">
        {user.firstName} {user.lastName}
      </span>
    </div>
  )
}

const COLUMN_COUNT = 7

export const Tickets = () => {
  const { user } = useAuth()
  const canCreateTicket =
    user?.role === 'EMPLOYEE' || user?.role === 'IT_TECHNICIAN'
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const limit = 10
  const [status, setStatus] = useState('ALL')
  const [priority, setPriority] = useState('ALL')
  const [category, setCategory] = useState('ALL')
  const [search, setSearch] = useState('')

  const { data, isLoading, isError, error } = useTickets({
    search: search || undefined,
    status: status === 'ALL' ? undefined : status,
    priority: priority === 'ALL' ? undefined : priority,
    category: category === 'ALL' ? undefined : category,
    page,
    limit,
  })

  useEffect(() => {
    setPage(1)
  }, [search, status, priority, category])

  const tickets = data?.data ?? []
  const meta = data?.meta
  const hasFilters =
    search !== '' || status !== 'ALL' || priority !== 'ALL' || category !== 'ALL'

  function resetFilters() {
    setSearch('')
    setStatus('ALL')
    setPriority('ALL')
    setCategory('ALL')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Tickets</h1>
          <p className="text-muted-foreground text-sm">
            Manage and monitor your support tickets.
          </p>
        </div>

        {canCreateTicket && (
          <Button onClick={() => navigate('/tickets/create')}>
            Create Ticket
          </Button>
        )}
      </div>

      <div className="bg-card flex flex-col gap-3 rounded-xl border p-4 lg:flex-row lg:items-center">
        <div className="relative lg:max-w-sm lg:flex-1">
          <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <Input
            placeholder="Search tickets..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="pl-9"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Select
            value={status}
            onValueChange={(value) => {
              if (value !== null) setStatus(value)
            }}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Statuses</SelectItem>
              <SelectItem value="OPEN">Open</SelectItem>
              <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
              <SelectItem value="RESOLVED">Resolved</SelectItem>
              <SelectItem value="CLOSED">Closed</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={priority}
            onValueChange={(value) => {
              if (value !== null) setPriority(value)
            }}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Priorities</SelectItem>
              <SelectItem value="LOW">Low</SelectItem>
              <SelectItem value="MEDIUM">Medium</SelectItem>
              <SelectItem value="HIGH">High</SelectItem>
              <SelectItem value="CRITICAL">Critical</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={category}
            onValueChange={(value) => {
              if (value !== null) setCategory(value)
            }}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Categories</SelectItem>
              <SelectItem value="HARDWARE">Hardware</SelectItem>
              <SelectItem value="SOFTWARE">Software</SelectItem>
              <SelectItem value="NETWORK">Network</SelectItem>
              <SelectItem value="SECURITY">Security</SelectItem>
              <SelectItem value="OTHER">Other</SelectItem>
            </SelectContent>
          </Select>

          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={resetFilters}>
              Clear filters
            </Button>
          )}
        </div>
      </div>

      <div className="bg-card overflow-hidden rounded-xl border">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground border-b text-xs uppercase tracking-wide">
              <tr className="text-left">
                <th className="px-4 py-3 font-medium">Ticket</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Priority</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Assigned to</th>
                <th className="px-4 py-3 font-medium">Created</th>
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
                    Failed to load tickets: {error.message}
                  </td>
                </tr>
              )}

              {!isLoading && !isError && tickets.length === 0 && (
                <tr>
                  <td
                    colSpan={COLUMN_COUNT}
                    className="text-muted-foreground px-4 py-12 text-center"
                  >
                    {hasFilters
                      ? 'No tickets match your filters.'
                      : 'No tickets found.'}
                  </td>
                </tr>
              )}

              {tickets.map((ticket) => (
                <tr
                  key={ticket.id}
                  onClick={() => navigate(`/tickets/${ticket.id}`)}
                  className="hover:bg-muted/40 cursor-pointer transition-colors"
                >
                  <td className="max-w-xs px-4 py-3">
                    <div className="truncate font-medium">{ticket.title}</div>
                    <div className="text-muted-foreground text-xs">
                      #{ticket.id}
                    </div>
                  </td>

                  <td className="text-muted-foreground px-4 py-3">
                    {formatLabel(ticket.category)}
                  </td>

                  <td className="px-4 py-3">
                    <StyledBadge value={ticket.priority} styles={priorityStyles} />
                  </td>

                  <td className="px-4 py-3">
                    <StyledBadge value={ticket.status} styles={statusStyles} />
                  </td>

                  <td className="px-4 py-3">
                    <Assignee user={ticket.assignedTo} />
                  </td>

                  <td className="text-muted-foreground px-4 py-3 whitespace-nowrap">
                    {new Date(ticket.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-4 py-3 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(event) => {
                        event.stopPropagation()
                        navigate(`/tickets/${ticket.id}`)
                      }}
                    >
                      View
                      <ChevronRight className="size-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {meta && (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground text-sm">
            Showing {tickets.length} of {meta.total} tickets
            {' · '}
            Page {meta.currentPage} of {meta.totalPages}
          </p>

          <Pagination className="mx-0 w-auto justify-start">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  aria-disabled={page <= 1}
                  className={
                    page <= 1
                      ? 'pointer-events-none opacity-50'
                      : 'cursor-pointer'
                  }
                />
              </PaginationItem>

              <PaginationItem>
                <span className="px-3 text-sm font-medium">
                  {meta.currentPage}
                </span>
              </PaginationItem>

              <PaginationItem>
                <PaginationNext
                  onClick={() =>
                    setPage((current) => Math.min(meta.totalPages, current + 1))
                  }
                  aria-disabled={page >= meta.totalPages}
                  className={
                    page >= meta.totalPages
                      ? 'pointer-events-none opacity-50'
                      : 'cursor-pointer'
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  )
}