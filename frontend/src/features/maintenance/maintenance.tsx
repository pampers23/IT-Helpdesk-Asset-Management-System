import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/features/auth/use-auth'
import { useMaintenance } from './use-maintenance'
import { AssignTechnicianDialog } from './components/assign-technician-dialog'
import { CreateMaintenanceDialog } from './components/create-maintenance-dialog'
import { MaintenanceFilters } from './components/maintenance-filters'
import { MaintenanceStats } from './components/maintenance-stats'
import { MaintenanceTable } from './components/maintenance-table'
import { UpdateStatusDialog } from './components/update-status-dialog'
import type { MaintenanceRecord } from './components/types'
import { MaintenancePagination } from './components/maintenance-pagination'

export const Maintenance = () => {
  const { user } = useAuth()
  const { data, isLoading, isError } = useMaintenance()

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('ALL')

  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [assignTarget, setAssignTarget] = useState<MaintenanceRecord | null>(null)
  const [updateTarget, setUpdateTarget] = useState<MaintenanceRecord | null>(null)

  const list = data ?? []
  const term = search.trim().toLowerCase()

  const filtered = list.filter((record) => {
    const matchesStatus = status === 'ALL' || record.status === status
    const matchesSearch =
      !term ||
      record.asset.name.toLowerCase().includes(term) ||
      record.asset.assetTag.toLowerCase().includes(term) ||
      record.description.toLowerCase().includes(term) ||
      record.type.toLowerCase().includes(term) ||
      `${record.assignedTo?.firstName ?? ''} ${record.assignedTo?.lastName ?? ''}`
        .toLowerCase()
        .includes(term)

    return matchesStatus && matchesSearch
  })

  const hasFilters = search !== '' || status !== 'ALL'

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const handleStatusChange = (value: string) => {
    setStatus(value)
    setPage(1)
  }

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
          <h1 className="text-2xl font-bold tracking-tight">Maintenance</h1>
          <p className="text-muted-foreground text-sm">
            Manage and monitor asset maintenance records.
          </p>
        </div>

        <Button onClick={() => setIsCreateOpen(true)}>
          <Plus className="size-4" />
          Create maintenance
        </Button>
      </div>

      <MaintenanceStats
        records={list}
        activeStatus={status}
        onSelect={setStatus}
      />

      <MaintenanceFilters
        search={search}
        status={status}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
        onClear={() => {
          setSearch('')
          setStatus('ALL')
          setPage(1)
        }}
      />

      <MaintenanceTable
        records={paginated}
        user={user}
        isLoading={isLoading}
        isError={isError}
        hasFilters={hasFilters}
        onAssign={setAssignTarget}
        onUpdate={setUpdateTarget}
      />

      {!isLoading && !isError && (
        <MaintenancePagination
          page={currentPage}
          pageSize={pageSize}
          total={filtered.length}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPageSize(size)
            setPage(1)
          }}
        />
      )}

      {isCreateOpen && (
        <CreateMaintenanceDialog open onOpenChange={setIsCreateOpen} />
      )}

      {assignTarget && (
        <AssignTechnicianDialog
          record={assignTarget}
          open
          onOpenChange={(open) => !open && setAssignTarget(null)}
        />
      )}

      {updateTarget && (
        <UpdateStatusDialog
          record={updateTarget}
          open
          onOpenChange={(open) => !open && setUpdateTarget(null)}
        />
      )}
    </div>
  )
}