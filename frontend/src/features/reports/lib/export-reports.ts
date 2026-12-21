
import type {
  TicketStatistics,
  AssetStatistics,
  MaintenanceStatistics,
} from '@/lib/types/type'

interface ExportReportsData {
  tickets: TicketStatistics
  assets: AssetStatistics
  maintenance: MaintenanceStatistics
}

export const exportReportsToCSV = ({
  tickets,
  assets,
  maintenance,
}: ExportReportsData) => {
  const rows: string[][] = [
    ['RESOLVEIT - REPORTS AND ANALYTICS'],
    ['Generated At', new Date().toLocaleString()],
    [],
    ['OVERVIEW'],
    ['Metric', 'Value'],
    ['Total Tickets', String(tickets.totalTickets)],
    ['Total Assets', String(assets.totalAssets)],
    ['Total Maintenance', String(maintenance.totalMaintenance)],
    ['Open Tickets', String(tickets.byStatus.OPEN)],
    [
      'Maintenance Completion Rate',
      `${
        maintenance.totalMaintenance > 0
          ? (
              (maintenance.byStatus.COMPLETED /
                maintenance.totalMaintenance) *
              100
            ).toFixed(1)
          : '0'
      }%`,
    ],
    [
      'Unassigned Maintenance',
      String(
        maintenance.byTechnician.find(
          (technician) => technician.technicianId === null
        )?.totalMaintenance ?? 0
      ),
    ],
    [],
    ['TICKET ANALYTICS'],
    ['Category', 'Count'],
    ...Object.entries(tickets.byCategory).map(
      ([category, count]) => [category, String(count)]
    ),
    [],
    ['ASSET ANALYTICS'],
    ['Category', 'Count'],
    ...Object.entries(assets.byCategory).map(
      ([category, count]) => [category, String(count)]
    ),
    [],
    ['ASSET CONDITION'],
    ['Condition', 'Count'],
    ...Object.entries(assets.byCondition).map(
      ([condition, count]) => [condition, String(count)]
    ),
    [],
    ['MAINTENANCE ANALYTICS'],
    ['Type', 'Count'],
    ...Object.entries(maintenance.byType).map(
      ([type, count]) => [type, String(count)]
    ),
    [],
    ['TECHNICIAN WORKLOAD'],
    ['Technician', 'Total Maintenance'],
    ...maintenance.byTechnician.map(
      (technician) => [
        technician.technicianName,
        String(technician.totalMaintenance),
      ]
    ),
  ]

  const csvContent = rows
    .map((row) =>
      row
        .map((value) => `"${value.replace(/"/g, '""')}"`)
        .join(',')
    )
    .join('\r\n')

  const blob = new Blob(
    ['\uFEFF', csvContent],
    { type: 'text/csv;charset=utf-8;' }
  )

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = `resolveit-reports-${new Date()
    .toISOString()
    .slice(0, 10)}.csv`

  link.click()
  URL.revokeObjectURL(url)
}
