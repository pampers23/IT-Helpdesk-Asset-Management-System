import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight, Search, UserRound } from 'lucide-react'
import { useTickets } from './use-tickets'
import { formatDate, formatLabel, priorityStyles, statusStyles, StyledBadge } from './ticket-ui'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/features/auth/use-auth'

function toOptions(allLabel: string, values: string[]) {
  return [
    { value: 'ALL', label: allLabel },
    ...values.map((value) => ({ value, label: formatLabel(value) })),
  ]
}

const statusOptions = toOptions('All statuses', Object.keys(statusStyles))
const priorityOptions = toOptions('All priorities', Object.keys(priorityStyles))
const categoryOptions = toOptions('All categories', ['HARDWARE', 'SOFTWARE', 'NETWORK', 'SECURITY', 'OTHER'])

function FilterSelect({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: { value: string; label: string }[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <Select
      items={options}
      value={value}
      onValueChange={(next) => {
        if (next !== null) onChange(next)
      }}
    >
      <SelectTrigger className="w-40" aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function Assignee({ user }: { user: { firstName: string; lastName: string } | null }) {
  return (
    <div className="flex items-center gap-2">
      <div className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-full text-xs font-medium">
        {user ? `${user.firstName[0] ?? ''}${user.lastName[0] ?? ''}`.toUpperCase() : <UserRound className="size-3.5" />}
      </div>
      <span className={user ? 'text-sm' : 'text-muted-foreground text-sm'}>
        {user ? `${user.firstName} ${user.lastName}` : 'Unassigned'}
      </span>
    </div>
  )
}

const COLUMNS = ['Ticket', 'Category', 'Priority', 'Status', 'Assigned to', 'Created']
const COLUMN_COUNT = COLUMNS.length + 1
const LIMIT = 10

export const Tickets = () => {
  const { user } = useAuth()
  const canCreateTicket = user?.role === 'EMPLOYEE' || user?.role === 'IT_TECHNICIAN'
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState('ALL')
  const [priority, setPriority] = useState('ALL')
  const [category, setCategory] = useState('ALL')
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
      setPage(1)
    }, 300)
    return () => clearTimeout(timer)
  }, [search])

  const { data, isLoading, isError, error } = useTickets({
    search: debouncedSearch || undefined,
    status: status === 'ALL' ? undefined : status,
    priority: priority === 'ALL' ? undefined : priority,
    category: category === 'ALL' ? undefined : category,
    page,
    limit: LIMIT,
  })

  const tickets = data?.data ?? []
  const meta = data?.meta
  const hasFilters = search !== '' || status !== 'ALL' || priority !== 'ALL' || category !== 'ALL'
  const first = meta ? (meta.currentPage - 1) * LIMIT + 1 : 0

  function filterBy(setter: (value: string) => void) {
    return (value: string) => {
      setter(value)
      setPage(1)
    }
  }

  function resetFilters() {
    setSearch('')
    setDebouncedSearch('')
    setStatus('ALL')
    setPriority('ALL')
    setCategory('ALL')
    setPage(1)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Tickets</h1>
          <p className="text-muted-foreground text-sm">Manage and monitor your support tickets.</p>
        </div>
        {canCreateTicket && <Button onClick={() => navigate('/tickets/create')}>Create ticket</Button>}
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative lg:max-w-sm lg:flex-1">
          <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <Input
            aria-label="Search tickets"
            placeholder="Search tickets..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <FilterSelect label="Status" options={statusOptions} value={status} onChange={filterBy(setStatus)} />
          <FilterSelect label="Priority" options={priorityOptions} value={priority} onChange={filterBy(setPriority)} />
          <FilterSelect label="Category" options={categoryOptions} value={category} onChange={filterBy(setCategory)} />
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
            <thead className="bg-muted/50 text-muted-foreground border-b">
              <tr className="text-left">
                {COLUMNS.map((column) => (
                  <th key={column} className="px-4 py-3 font-medium">{column}</th>
                ))}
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
                      <div className="bg-muted h-5 animate-pulse rounded" />
                    </td>
                  </tr>
                ))}

              {isError && (
                <tr>
                  <td colSpan={COLUMN_COUNT} className="text-destructive px-4 py-12 text-center">
                    Failed to load tickets: {error.message}
                  </td>
                </tr>
              )}

              {!isLoading && !isError && tickets.length === 0 && (
                <tr>
                  <td colSpan={COLUMN_COUNT} className="text-muted-foreground px-4 py-12 text-center">
                    {hasFilters ? 'No tickets match your filters.' : 'No tickets found.'}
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
                    <Link
                      to={`/tickets/${ticket.id}`}
                      onClick={(event) => event.stopPropagation()}
                      className="block truncate font-medium hover:underline"
                    >
                      {ticket.title}
                    </Link>
                    <div className="text-muted-foreground text-xs">#{ticket.id}</div>
                  </td>
                  <td className="text-muted-foreground px-4 py-3">{formatLabel(ticket.category)}</td>
                  <td className="px-4 py-3">
                    <StyledBadge value={ticket.priority} styles={priorityStyles} />
                  </td>
                  <td className="px-4 py-3">
                    <StyledBadge value={ticket.status} styles={statusStyles} />
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Assignee user={ticket.assignedTo} />
                  </td>
                  <td className="text-muted-foreground px-4 py-3 whitespace-nowrap">
                    {formatDate(ticket.createdAt)}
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
            {tickets.length > 0
              ? `Showing ${first}–${first + tickets.length - 1} of ${meta.total} tickets`
              : `${meta.total} tickets`}
          </p>
          <Pagination className="mx-0 w-auto justify-start">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  aria-disabled={page <= 1}
                  className={page <= 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                />
              </PaginationItem>
              <PaginationItem>
                <span className="px-3 text-sm font-medium">
                  Page {meta.currentPage} of {meta.totalPages}
                </span>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext
                  onClick={() => setPage((current) => Math.min(meta.totalPages, current + 1))}
                  aria-disabled={page >= meta.totalPages}
                  className={page >= meta.totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  )
}