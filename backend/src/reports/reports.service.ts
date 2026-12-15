import { PrismaService } from '@/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { Prisma, TicketCategory, TicketPriority, TicketStatus, UserRole } from 'generated/prisma/client';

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
}
