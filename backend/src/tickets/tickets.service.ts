import { PrismaService } from '@/prisma/prisma.service';
import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { NotificationType, TicketHistoryAction, UserRole } from '../../generated/prisma/enums';
import { Prisma } from 'generated/prisma/client';
import { AssignTicketDto } from './dto/assign-ticket.dto';
import { UpdateTicketStatusDto } from './dto/update-ticket-status.dto';
import { FilterTicketDto, SortOrder, TicketSortBy } from './dto/filter-ticket.dto';

@Injectable()
export class TicketsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateTicketDto, createdById: number) {
    if (dto.assetId !== undefined) {
      const asset = await this.prisma.asset.findUnique({
        where: { id: dto.assetId }
      });

      if (!asset) {
        throw new NotFoundException('Asset not found');
      }
    }

    return this.prisma.$transaction(async (tx) => {
      const ticket = await tx.ticket.create({
        data: {
          title: dto.title,
          description: dto.description,
          category: dto.category,
          priority: dto.priority,
          createdById,
          assetId: dto.assetId,
        }
      })

      await tx.ticketHistory.create({
        data: {
          action: TicketHistoryAction.CREATED,
          ticketId: ticket.id,
          performedById: createdById,
          newStatus: ticket.status,
        }
      })

      return ticket;
    });
  }

  async findAll(createdById: number, role: UserRole, filters: FilterTicketDto) {
      const page = filters.page ?? 1;
      const limit = filters.limit ?? 10;
      const skip = (page - 1) * limit;
      const sortBy = filters.sortBy ?? TicketSortBy.createdAt;
      const sortOrder = filters.sortOrder ?? SortOrder.desc;

      let where: Prisma.TicketWhereInput = {};

      if (role === UserRole.EMPLOYEE) {
        where = {
          createdById: createdById,
        };
      } else if (role === UserRole.IT_TECHNICIAN) {
        where = {
          assignedToId: createdById,
        };
      }

      if (filters.status) {
        where.status = filters.status;
      }

      if (filters.priority) {
        where.priority = filters.priority;
      }

      if (filters.category) {
        where.category = filters.category;
      }

      if (filters.search) {
        where.OR = [
          {
            title: {
              contains: filters.search,
            },
          },
          {
            description: {
              contains: filters.search,
            },
          },
        ];
      }

      const [tickets, totalTickets] = await this.prisma.$transaction([
        this.prisma.ticket.findMany({
          where,
          skip,
          take: limit,
          orderBy: [
            { [sortBy]: sortOrder },
            { id: 'asc' },
          ],
          select: {
            id: true,
            title: true,
            description: true,
            category: true,
            priority: true,
            status: true,
            createdBy: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                role: true,
              },
            },
            createdAt: true,
            updatedAt: true,
            assignedTo: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                role: true,
              },
            },
            asset: {
              select: {
                id: true,
                assetTag: true,
                name: true,
                category: true,
                status: true,
                condition: true,
                brand: true,
                model: true,
                serialNumber: true,
              }
            },
          },
        }),
        this.prisma.ticket.count({
          where,
        }),
      ]);

      return {
        data: tickets,
        meta: {
          total: totalTickets,
          currentPage: page,
          limit,
          totalPages: Math.ceil(totalTickets / limit),
        },
      };
  }

   async assignTicket (ticketId: number, dto: AssignTicketDto, userId: number) {
     const ticket = await this.prisma.ticket.findUnique({
        where: {
          id: ticketId,
        }
     });

     if (!ticket) {
       throw new NotFoundException("Not Found")
     }

     const user = await this.prisma.user.findUnique({
        where: {
          id: dto.assignedToId,
        }
     });

     if (!user) {
      throw new NotFoundException("User does not exist");
     }

     if (user.role !== UserRole.IT_TECHNICIAN) {
        throw new ForbiddenException('User is not an IT Technician')
     }

     if (!user.isActive) {
        throw new BadRequestException('Technician account is inactive')
     }

     if (ticket.assignedToId === dto.assignedToId) throw new BadRequestException('Ticket is already assigned to this technician')

      return this.prisma.$transaction(async (tx) => {
        const updated = await tx.ticket.update({
          where: { id: ticketId },
          data: { assignedToId: dto.assignedToId },
          select: {
            id: true,
            title: true,
            description: true,
            status: true,
            priority: true,
            category: true,
            createdAt: true,
            updatedAt: true,
            assignedTo: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                role: true,
              },
            },
            createdBy: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                role: true,
              }
            },
          }
        })

        await tx.ticketHistory.create({
          data: {
            action: TicketHistoryAction.ASSIGNED,
            ticketId,
            performedById: userId,
            previousAssignedToId: ticket.assignedToId,
            newAssignedToId: dto.assignedToId,
          }
        })

        if (dto.assignedToId !== userId) {
          await tx.notification.create({
            data: {
              type: NotificationType.TICKET_ASSIGNED,
              title: 'Ticket Assigned',
              message: `You have been assigned to ticket #${ticket.id}: ${ticket.title}`,
              recipientId: dto.assignedToId,
              senderId: userId,
              ticketId,
            }
          })
        }

        return updated;
      })
   }

   async updateStatus(
    ticketId: number,
    userId: number,
    role: UserRole,
    dto: UpdateTicketStatusDto,
  ) {
    const ticket = await this.prisma.ticket.findUnique({
      where: {
        id: ticketId,
      },
      select: {
        id: true,
        assignedToId: true,
        status: true,
        createdById: true,
      },
    });

    if (!ticket) {
      throw new NotFoundException('Ticket not found');
    }

    if (role !== UserRole.ADMIN && role !== UserRole.IT_TECHNICIAN) {
      throw new ForbiddenException('You cannot update ticket status');
    }

    if (
      role === UserRole.IT_TECHNICIAN &&
      ticket.assignedToId !== userId
    ) {
      throw new ForbiddenException('You can only update tickets assigned to you');
    }

    if (ticket.status === dto.status) {
      throw new BadRequestException('Ticket already has this status');
    }

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.ticket.update({
        where: { id: ticketId },
        data: { status: dto.status },
        select: {
          id: true,
          title: true,
          description: true,
          status: true,
          priority: true,
          category: true,
          createdAt: true,
          updatedAt: true,
          assignedTo: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              role: true,
            },
          },
          createdBy: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              role: true,
            }
          },
        }
      })

      await tx.ticketHistory.create({
        data: {
          action: TicketHistoryAction.STATUS_CHANGED,
          ticketId,
          performedById: userId,
          previousStatus: ticket.status,
          newStatus: dto.status,
        }
      })

      if (ticket.createdById !== userId) {
        await tx.notification.create({
          data: {
            type: NotificationType.TICKET_STATUS_CHANGED,
            title: 'Ticket Status Updated',
            message: `Ticket #${ticket.id} status changed from ${ticket.status} to ${dto.status}.`,
            recipientId: ticket.createdById,
            senderId: userId,
            ticketId,
          }
        });
      }

      return updated;
    })
  }

  async findOne(ticketId: number, userId: number, role: UserRole) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { id: ticketId },
      select: {
        id: true,
        createdById: true,
        assignedToId: true,
      }
    });

    if (!ticket) {
      throw new NotFoundException('Ticket does not exist')
    }

    if (role === UserRole.EMPLOYEE && ticket.createdById !== userId) {
      throw new ForbiddenException('You can only view tickets you created');
    }

    if (role === UserRole.IT_TECHNICIAN && ticket.assignedToId !== userId) {
      throw new ForbiddenException('You can only view tickets assigned to you');
    }

    return this.prisma.ticket.findUnique({
      where: {
        id: ticketId,
      },
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        priority: true,
        category: true,
        createdAt: true,
        updatedAt: true,
        createdBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            role: true,
          }
        },
        assignedTo: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            role: true,
          },
        },
        asset: {
            select: {
              id: true,
              assetTag: true,
              name: true,
              category: true,
              status: true,
              condition: true,
              brand: true,
              model: true,
              serialNumber: true,
            },
          },
      },
    });
  }

  async findHistory(ticketId: number, userId: number, role: UserRole) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { id: ticketId },
      select: {
        id: true,
        createdById: true,
        assignedToId: true,
      }
    })

    if (!ticket) {
      throw new NotFoundException('Ticket does not exist')
    }

    if (role === UserRole.EMPLOYEE && ticket.createdById !== userId) {
      throw new ForbiddenException('You can only view tickets you created');
    }

    if (role === UserRole.IT_TECHNICIAN && ticket.assignedToId !== userId) {
      throw new ForbiddenException('You can only view tickets assigned to you');
    }

    return this.prisma.ticketHistory.findMany({
      where: { ticketId },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        action: true,
        previousStatus: true,
        newStatus: true,
        previousAssignedToId: true,
        newAssignedToId: true,
        performedBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            role: true,
          }
        },
        createdAt: true,
      }
    });
  }
}
