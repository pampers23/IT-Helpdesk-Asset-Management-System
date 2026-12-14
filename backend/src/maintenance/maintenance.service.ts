import { PrismaService } from '@/prisma/prisma.service';
import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateMaintenanceDto } from './dto/create-maintenance.dto';
import { AssetStatus, MaintenanceStatus, UserRole, MaintenanceHistoryAction, NotificationType } from '../../generated/prisma/enums';
import { Prisma } from 'generated/prisma/browser';
import { AssignMaintenanceDto } from './dto/assign-maintenance.dto';
import { UpdateMaintenanceStatusDto } from './dto/update-maintenance.dto';

@Injectable()
export class MaintenanceService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateMaintenanceDto, userId: number) {
    const asset = await this.prisma.asset.findUnique({
      where: { id: dto.assetId },
      select: {
        id: true,
        assetTag: true,
        name: true,
        status: true,
      }
    });

    if (!asset) {
      throw new NotFoundException('Asset not found');
    }

    if (asset.status === AssetStatus.RETIRED) {
      throw new BadRequestException('Cannot create maintenance record for a retired asset')
    }

    return this.prisma.$transaction(async (tx) => {
      const record = await tx.maintenanceRecord.create({
        data: {
        assetId: dto.assetId,
        reportedById: userId,
        type: dto.type,
        description: dto.description,
        ...(dto.scheduledAt && {
          scheduledAt: new Date(dto.scheduledAt),
        })
      },
      select: {
        id: true,
        type: true,
        status: true,
        description: true,
        scheduledAt: true,
        createdAt: true,
        asset: {
          select: {
            assetTag: true,
            name: true,
            category: true,
          },
        },
        reportedBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          }
        }
      }
      })

      await tx.maintenanceHistory.create({
       data: {
          action: MaintenanceHistoryAction.CREATED,
          maintenanceId: record.id,
          performedById: userId,
          newStatus: MaintenanceStatus.OPEN,
        },
      });

      return record;
    });
  }

  async findAll(user: { id: number; role: UserRole }) {
    let where: Prisma.MaintenanceRecordWhereInput = {}

    if (user.role === UserRole.IT_TECHNICIAN) {
        where = { assignedToId: user.id }
    } else if (user.role === UserRole.EMPLOYEE) {
        where = { reportedById: user.id }
    }

    return this.prisma.maintenanceRecord.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        asset: {
          select: {
            id: true,
            assetTag: true,
            name: true,
            category: true,
          },
        },
        reportedBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          }
        },
        assignedTo: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          }
        }
      },
    });
  }

  async assign(id: number, dto: AssignMaintenanceDto, userId: number) {
    const maintenance = await this.prisma.maintenanceRecord.findUnique({
      where: { id },
      select: {
        id: true,
        status: true,
        assignedToId: true
      }
    })

    if (!maintenance) {
      throw new NotFoundException('Maintenance record not found')
    }

    if (maintenance.status === MaintenanceStatus.COMPLETED || maintenance.status === MaintenanceStatus.CANCELLED) {
      throw new BadRequestException('Cannot assign a completed or cancelled maintenance record')
    }

    const technician = await this.prisma.user.findUnique({
      where: { id: dto.assignedToId },
    });

    if (!technician) {
      throw new NotFoundException('Technician not found')
    }

    if (!technician.isActive) {
      throw new BadRequestException('Cannot assign maintenance to an inactive user')
    }

    if (technician.role !== UserRole.IT_TECHNICIAN) {
      throw new BadRequestException('Only IT technicians can be assigned to maintenance records.')
    }

    if (maintenance.assignedToId === technician.id) {
      throw new BadRequestException('Maintenance record is already assigned to this technician')
    }

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.maintenanceRecord.update({
        where: { id },
        data: {
          assignedToId: technician.id,
        },
        select: {
          id: true,
          status: true,
          assignedToId: true,
          assignedTo: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
            }
          }
        },
      })

      await tx.maintenanceHistory.create({
        data: {
          action: MaintenanceHistoryAction.ASSIGNED,
          maintenanceId: maintenance.id,
          performedById: userId,
          previousAssignedToId: maintenance.assignedToId,
          newAssignedToId: technician.id
        }
      })

      if (technician.id !== userId) {
        await tx.notification.create({
          data: {
            type: NotificationType.MAINTENANCE_ASSIGNED,
            title: 'Maintenance Assigned',
            message: `You have been assigned to maintenance record #${maintenance.id}.`,
            recipientId: technician.id,
            actorId: userId,
            maintenanceId: maintenance.id,
          }
        });
      }

      return updated;
    });
  }

  async updateStatus(id: number, dto: UpdateMaintenanceStatusDto, user: { id: number, role: UserRole }) {
    const maintenance = await this.prisma.maintenanceRecord.findUnique({
      where: { id },
      select: {
        id: true,
        status: true,
        completedAt: true,
        assignedToId: true,
        reportedById: true,
      }
    });

    if (!maintenance) {
      throw new NotFoundException('Maintenance record not found')
    }

    if (user.role === UserRole.IT_TECHNICIAN && maintenance.assignedToId !== user.id) {
      throw new ForbiddenException('You can only update maintenance assigned to you')
    }

    if (maintenance.status === MaintenanceStatus.COMPLETED || maintenance.status === MaintenanceStatus.CANCELLED) {
      throw new BadRequestException('Cannot update a completed or cancelled maintenance record')
    }

    if (maintenance.status === dto.status) {
      throw new BadRequestException('Maintenance record already has this status')
    }

    if (maintenance.status === MaintenanceStatus.IN_PROGRESS && dto.status === MaintenanceStatus.OPEN) {
      throw new BadRequestException('Cannot move an in-progress record back to open')
    }

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.maintenanceRecord.update({
        where: { id },
        data: {
          status: dto.status,
          completedAt: dto.status === MaintenanceStatus.COMPLETED ? new Date() : null
        },
        select: {
          id: true,
          status: true,
          completedAt: true,
          updatedAt: true,
        }
      });

      await tx.maintenanceHistory.create({
        data: {
          action: MaintenanceHistoryAction.STATUS_CHANGED,
          maintenanceId: id,
          performedById: user.id,
          previousStatus: maintenance.status,
          newStatus: dto.status,
        },
      });

      if (maintenance.reportedById !== user.id) {
        await tx.notification.create({
          data: {
            type: NotificationType.MAINTENANCE_STATUS_CHANGED,
            title: 'Maintenance Status Updated',
            message: `Maintenance record #${id} status changed from ${maintenance.status} to ${dto.status}.`,
            recipientId: maintenance.reportedById,
            actorId: user.id,
            maintenanceId: id,
          }
        });
      }

      return updated;
    });
  }

  async findHistory(id: number, user: { id: number, role: UserRole }) {
    const maintenance = await this.prisma.maintenanceRecord.findUnique({
      where: { id },
      select: {
        id: true,
        reportedById: true,
        assignedToId: true,
      },
    });

    if (!maintenance) throw new NotFoundException('Maintenance record not found')

    const isAllowed = user.role === UserRole.ADMIN ||
    (user.role === UserRole.IT_TECHNICIAN && maintenance.assignedToId === user.id) ||
    (user.role === UserRole.EMPLOYEE && maintenance.reportedById === user.id)

    if (!isAllowed) throw new ForbiddenException('You are not allowed to view this maintenance history')

    return this.prisma.maintenanceHistory.findMany({
      where: { maintenanceId: id },
      orderBy: { createdAt: 'desc' },
      include: {
        performedBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          }
        },
      }
    });
  }
}
