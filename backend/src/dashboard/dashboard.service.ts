import { PrismaService } from '@/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { AssetStatus, MaintenanceStatus, TicketPriority, TicketStatus, UserRole } from '../../generated/prisma/enums';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getTicketStatistics(userId: number, userRole: UserRole) {
    const where =
      userRole === UserRole.IT_TECHNICIAN
        ? { assignedToId: userId }
        : {};

    const totalTickets = await this.prisma.ticket.count({
      where,
    });

    const groupedTickets = await this.prisma.ticket.groupBy({
      by: ['status'],
      where,
      _count: {
        status: true,
      },
    });

    const groupedByPriority = await this.prisma.ticket.groupBy({
      by: ['priority'],
      where,
      _count: {
        priority: true,
      },
    });

    const defaultStatusCounts = Object.fromEntries(
      Object.values(TicketStatus).map((status) => [status, 0]),
    );

    const defaultPriorityCounts = Object.fromEntries(
      Object.values(TicketPriority).map((priority) => [priority, 0]),
    );

    const byStatus = {
      ...defaultStatusCounts,
      ...Object.fromEntries(
        groupedTickets.map((group) => [group.status, group._count.status]),
      ),
    };

    const byPriority = {
      ...defaultPriorityCounts,
      ...Object.fromEntries(
        groupedByPriority.map((group) => [group.priority, group._count.priority]),
      ),
    };

    return {
      total: totalTickets,
      byStatus,
      byPriority,
    };
  }

  async getAssetStatistics() {
    const totalAssets = await this.prisma.asset.count();

    const groupedAssets = await this.prisma.asset.groupBy({
      by: ['status'],
      _count: {
        status: true,
      },
    });

    const defaultStatusCounts = Object.fromEntries(
      Object.values(AssetStatus).map((status) => [status, 0])
    );

    const byStatus = {
      ...defaultStatusCounts,
      ...Object.fromEntries(
        groupedAssets.map((group) => [group.status, group._count.status])
      )
    };

    return {
      total: totalAssets,
      byStatus
    };
  }

  async getMaintenanceStatistics(userId: number, userRole: UserRole) {
    const where = userRole === UserRole.IT_TECHNICIAN ? { assignedToId: userId } : {};

    const totalMaintenances = await this.prisma.maintenanceRecord.count({
      where,
    });

    const groupedMaintenances = await this.prisma.maintenanceRecord.groupBy({
      by: ['status'],
      where,
      _count: {
        status: true,
      },
    });

    const defaultStatusCounts = Object.fromEntries(
      Object.values(MaintenanceStatus).map((status) => [status, 0])
    );

    const byStatus = {
      ...defaultStatusCounts,
      ...Object.fromEntries(
        groupedMaintenances.map((group) => [group.status, group._count.status])
      )
    };

    return {
      total: totalMaintenances,
      byStatus
    };
  }

  async getSummary(userId: number, userRole: UserRole) {
    const [tickets, assets, maintenance, recentTicketActivity] = await Promise.all([
      this.getTicketStatistics(userId, userRole),
      this.getAssetStatistics(),
      this.getMaintenanceStatistics(userId, userRole),
      this.getRecentTicketActivity(userId, userRole)
    ]);
    return { tickets, assets, maintenance, recentTicketActivity };
  }

  async getRecentTicketActivity(userId: number, userRole: UserRole) {
    const where = userRole === UserRole.IT_TECHNICIAN ? { ticket: { is: { assignedToId: userId } } } : {};

    return this.prisma.ticketHistory.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: 10,
      select: {
        id: true,
        action: true,
        previousStatus: true,
        newStatus: true,
        previousAssignedToId: true,
        newAssignedToId: true,
        createdAt: true,
        performedBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          }
        },
        ticket: {
          select: {
            id: true,
            title: true,
          }
        }
      },
    });
  }
}
