import { PrismaService } from '@/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { Prisma, TicketCategory, TicketPriority, TicketStatus, UserRole, AssetCategory, AssetCondition, AssetStatus, MaintenanceStatus, MaintenanceType } from 'generated/prisma/client';

@Injectable()
export class ReportsService {
  constructor(private prisma: PrismaService) {}

  async getTicketStatistics(userId: number, userRole: UserRole) {
     const where: Prisma.TicketWhereInput =
      userRole === UserRole.IT_TECHNICIAN ? { assignedToId: userId } : {}

    const [totalTickets, ticketsByStatus, ticketsByPriority, ticketsByCategory] =
      await Promise.all([
        this.prisma.ticket.count({ where }),
        this.prisma.ticket.groupBy({
          by: ['status'],
          where,
          _count: { _all: true },
        }),
        this.prisma.ticket.groupBy({
          by: ['priority'],
          where,
          _count: { _all: true },
        }),
        this.prisma.ticket.groupBy({
          by: ['category'],
          where,
          _count: { _all: true },
        }),
      ])

    const byStatus = Object.values(TicketStatus).reduce(
      (acc, status) => {
        const group = ticketsByStatus.find((item) => item.status === status)
        acc[status] = group?._count._all ?? 0
        return acc
      },
      {} as Record<TicketStatus, number>,
    )

    const byPriority = Object.values(TicketPriority).reduce(
      (acc, priority) => {
        const group = ticketsByPriority.find((item) => item.priority === priority)
        acc[priority] = group?._count._all ?? 0
        return acc
      },
      {} as Record<TicketPriority, number>,
    )

    const byCategory = Object.values(TicketCategory).reduce(
      (acc, category) => {
        const group = ticketsByCategory.find((item) => item.category === category)
        acc[category] = group?._count._all ?? 0
        return acc
      },
      {} as Record<TicketCategory, number>,
    )

    return {
      totalTickets,
      byStatus,
      byPriority,
      byCategory,
    }
  }

  async getAssetStatistics() {
    const [totalAssets, assetsByCategory, assetsByStatus, assetsByCondition] =
      await Promise.all([
        this.prisma.asset.count(),
        this.prisma.asset.groupBy({
          by: ['category'],
          _count: { _all: true },
        }),
        this.prisma.asset.groupBy({
          by: ['status'],
          _count: { _all: true },
        }),
        this.prisma.asset.groupBy({
          by: ['condition'],
          _count: { _all: true }
        }),
      ])
    
    const byCategory = Object.values(AssetCategory).reduce(
      (acc, category) => {
        const group = assetsByCategory.find((item) => item.category === category)
        acc[category] = group?._count._all ?? 0
        return acc
      },
      {} as Record<AssetCategory, number>
    )

    const byStatus = Object.values(AssetStatus).reduce(
      (acc, status) => {
        const group = assetsByStatus.find((item) => item.status === status)
        acc[status] = group?._count._all ?? 0
        return acc
      },
      {} as Record<AssetStatus, number>
    )

    const byCondition = Object.values(AssetCondition).reduce(
      (acc, condition) => {
        const group = assetsByCondition.find((item) => item.condition === condition)
        acc[condition] = group?._count._all ?? 0
        return acc
      },
      {} as Record<AssetCondition, number>
    )

    return {
      totalAssets,
      byCategory,
      byStatus,
      byCondition,
    }
  }

  async getMaintenanceStatistics(userId: number, userRole: UserRole) {
    const where: Prisma.MaintenanceRecordWhereInput = userRole === UserRole.IT_TECHNICIAN
     ? { assignedToId: userId } : {}

    const [totalMaintenance, maintenanceByStatus, maintenanceByType, maintenanceByTechnician] =
      await Promise.all([
        this.prisma.maintenanceRecord.count({ where }),
        this.prisma.maintenanceRecord.groupBy({
          by: ['status'],
          where,
          _count: { _all: true },
        }),
        this.prisma.maintenanceRecord.groupBy({
          by: ['type'],
          where,
          _count: { _all: true },
        }),
        this.prisma.maintenanceRecord.groupBy({
          by: ['assignedToId'],
          where,
          _count: { _all: true }
        }),
      ])

    const technicianIds = maintenanceByTechnician
      .map((item) => item.assignedToId)
      .filter((id): id is number => id !== null)

    const technicians = await this.prisma.user.findMany({
      where: {
        id: { in: technicianIds },
        role: UserRole.IT_TECHNICIAN,
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
      }
    });

    const byStatus = Object.values(MaintenanceStatus).reduce(
      (acc, status) => {
        const group = maintenanceByStatus.find((item) => item.status === status)
        acc[status] = group?._count._all ?? 0
        return acc
      },
      {} as Record<MaintenanceStatus, number>
    )

    const byType = Object.values(MaintenanceType).reduce(
      (acc, type) => {
        const group = maintenanceByType.find((item) => item.type === type)
        acc[type] = group?._count._all ?? 0
        return acc
      },
      {} as Record<MaintenanceType, number>
    )

    const byTechnician = maintenanceByTechnician.map((item) => {
      const technician = technicians.find(
        (user) => user.id === item.assignedToId
      )

      return {
        technicianId: item.assignedToId,
        technicianName: technician
          ? `${technician.firstName} ${technician?.lastName}`
          : 'Unassigned',
        totalMaintenance: item._count._all
      }
    })

    return { totalMaintenance, byStatus, byType, byTechnician };
  }
}
