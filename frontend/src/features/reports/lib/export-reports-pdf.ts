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

export const exportReportsToPDF = async ({
  tickets,
  assets,
  maintenance,
}: ExportReportsData) => {
  const [{ default: jsPDF }, { default: autoTable }] =
  await Promise.all([
    import('jspdf'),
    import('jspdf-autotable'),
  ])
  const doc = new jsPDF()

  const generatedAt = new Date().toLocaleString()

  doc.setFontSize(20)
  doc.text('ResolveIT - Reports & Analytics', 14, 20)

  doc.setFontSize(10)
  doc.text(`Generated: ${generatedAt}`, 14, 28)

  // Overview
  autoTable(doc, {
    startY: 36,
    head: [['Overview', 'Value']],
    body: [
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
    ],
    theme: 'grid',
    headStyles: { fillColor: [37, 99, 235] },
  })

  // Ticket analytics
  autoTable(doc, {
    head: [['Ticket Category', 'Count']],
    body: Object.entries(tickets.byCategory).map(
      ([category, count]) => [category, String(count)]
    ),
    theme: 'grid',
    headStyles: { fillColor: [37, 99, 235] },
  })

  // Asset analytics
  autoTable(doc, {
    head: [['Asset Category', 'Count']],
    body: Object.entries(assets.byCategory).map(
      ([category, count]) => [category, String(count)]
    ),
    theme: 'grid',
    headStyles: { fillColor: [37, 99, 235] },
  })

  autoTable(doc, {
    head: [['Asset Condition', 'Count']],
    body: Object.entries(assets.byCondition).map(
      ([condition, count]) => [condition, String(count)]
    ),
    theme: 'grid',
    headStyles: { fillColor: [37, 99, 235] },
  })

  // Maintenance analytics
  autoTable(doc, {
    head: [['Maintenance Type', 'Count']],
    body: Object.entries(maintenance.byType).map(
      ([type, count]) => [type, String(count)]
    ),
    theme: 'grid',
    headStyles: { fillColor: [37, 99, 235] },
  })

  // Technician workload
  autoTable(doc, {
    head: [['Technician', 'Total Maintenance']],
    body: maintenance.byTechnician.map(
      (technician) => [
        technician.technicianName,
        String(technician.totalMaintenance),
      ]
    ),
    theme: 'grid',
    headStyles: { fillColor: [37, 99, 235] },
  })

  doc.save(
    `resolveit-reports-${new Date().toISOString().slice(0, 10)}.pdf`
  )
}
