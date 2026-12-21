import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Boxes,
  ChevronRight,
  Package,
  Search,
  ShieldAlert,
  Plus
} from 'lucide-react'
import { useAssets } from './use-assets'
import { useAuth } from '@/features/auth/use-auth'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { TablePagination } from '@/components/table-pagination'

const statusStyles: Record<string, { badge: string; dot: string }> = {
  AVAILABLE: {
    badge: 'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300',
    dot: 'bg-green-500',
  },
  ASSIGNED: {
    badge: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
    dot: 'bg-blue-500',
  },
  MAINTENANCE: {
    badge: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
    dot: 'bg-amber-500',
  },
  RETIRED: {
    badge: 'bg-muted text-muted-foreground',
    dot: 'bg-gray-400',
  },
}

const statuses = ['AVAILABLE', 'ASSIGNED', 'MAINTENANCE', 'RETIRED']

function formatLabel(value: string) {
  return value
    .replaceAll('_', ' ')
    .toLowerCase()
    .replace(/^\w/, (c) => c.toUpperCase())
}

function StatusBadge({ value }: { value: string }) {
  const style = statusStyles[value] ?? { badge: 'bg-muted', dot: 'bg-gray-400' }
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

const COLUMN_COUNT = 5

export const Assets = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data: assets, isLoading, isError } = useAssets()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('ALL')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const handleStatusChange = (value: string) => {
    setStatus(value)
    setPage(1)
  }



  if (user?.role !== 'ADMIN' && user?.role !== 'IT_TECHNICIAN') {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
        <div className="bg-destructive/10 text-destructive flex size-12 items-center justify-center rounded-full">
          <ShieldAlert className="size-6" />
        </div>
        <div className="space-y-1">
          <h1 className="text-lg font-semibold">Access restricted</h1>
          <p className="text-muted-foreground text-sm">
            You don't have permission to manage assets.
          </p>
        </div>
      </div>
    )
  }

  const list = assets ?? []

  const counts = statuses.reduce<Record<string, number>>((acc, s) => {
    acc[s] = list.filter((asset) => asset.status === s).length
    return acc
  }, {})

  const term = search.trim().toLowerCase()
  const filtered = list.filter((asset) => {
    const matchesStatus = status === 'ALL' || asset.status === status
    const matchesSearch =
      !term ||
      asset.name.toLowerCase().includes(term) ||
      asset.assetTag.toLowerCase().includes(term)
    return matchesStatus && matchesSearch
  })

  const hasFilters = search !== '' || status !== 'ALL'

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const paginated = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Assets</h1>
          <p className="text-muted-foreground text-sm">
            Manage and monitor your organization's assets.
          </p>
        </div>

        <Button onClick={() => navigate('/assets/create')}>
          <Plus className="size-4" />
          Add Asset
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <div className="bg-card flex items-center gap-3 rounded-xl border p-4">
          <div className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-lg">
            <Boxes className="size-5" />
          </div>
          <div>
            <p className="text-muted-foreground text-xs">Total assets</p>
            <p className="text-2xl font-bold">{list.length}</p>
          </div>
        </div>

        {statuses.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => handleStatusChange(status === s ? 'ALL' : s)}
            className={cn(
              'bg-card hover:bg-muted/40 flex items-center gap-3 rounded-xl border p-4 text-left transition-colors',
              status === s && 'ring-ring/50 border-ring ring-[3px]',
            )}
          >
            <div
              className={cn(
                'flex size-10 items-center justify-center rounded-lg',
                statusStyles[s].badge,
              )}
            >
              <span className={cn('size-2.5 rounded-full', statusStyles[s].dot)} />
            </div>
            <div>
              <p className="text-muted-foreground text-xs">{formatLabel(s)}</p>
              <p className="text-2xl font-bold">{counts[s]}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-card flex flex-col gap-3 rounded-xl border p-4 lg:flex-row lg:items-center">
        <div className="relative lg:max-w-sm lg:flex-1">
          <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <Input
            placeholder="Search by name or asset tag..."
            value={search}
            onChange={(event) => handleSearchChange(event.target.value)}
            className="pl-9"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Select
            value={status}
            onValueChange={(value) => {
              if (value !== null) handleStatusChange(value)
            }}
          >
            <SelectTrigger className="w-44">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Statuses</SelectItem>
              {statuses.map((s) => (
                <SelectItem key={s} value={s}>
                  {formatLabel(s)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
              setSearch('')
              setStatus('ALL')
              setPage(1)
}}
            >
              Clear filters
            </Button>
          )}
        </div>
      </div>

      <div className="bg-card overflow-hidden rounded-xl border">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground border-b text-xs tracking-wide uppercase">
              <tr className="text-left">
                <th className="px-4 py-3 font-medium">Asset</th>
                <th className="px-4 py-3 font-medium">Asset tag</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Status</th>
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
                    Failed to load assets.
                  </td>
                </tr>
              )}

              {!isLoading && !isError && filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={COLUMN_COUNT}
                    className="text-muted-foreground px-4 py-12 text-center"
                  >
                    {hasFilters
                      ? 'No assets match your filters.'
                      : 'No assets found.'}
                  </td>
                </tr>
              )}

              {paginated.map((asset) => (
                <tr
                  key={asset.id}
                  onClick={() => navigate(`/assets/${asset.id}`)}
                  className="hover:bg-muted/40 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="bg-muted text-muted-foreground flex size-9 shrink-0 items-center justify-center rounded-lg">
                        <Package className="size-4" />
                      </div>
                      <span className="font-medium">{asset.name}</span>
                    </div>
                  </td>
                  <td className="text-muted-foreground px-4 py-3 font-mono text-xs">
                    {asset.assetTag}
                  </td>
                  <td className="text-muted-foreground px-4 py-3">
                    {formatLabel(asset.category)}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge value={asset.status} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(event) => {
                        event.stopPropagation()
                        navigate(`/assets/${asset.id}`)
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

      {!isLoading && !isError && (
        <TablePagination
          page={currentPage}
          pageSize={pageSize}
          total={filtered.length}
          itemLabel="assets"
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPageSize(size)
            setPage(1)
          }}
        />
      )}
    </div>
  )
}