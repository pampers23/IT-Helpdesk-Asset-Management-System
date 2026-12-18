
import { PrismaService } from '@/prisma/prisma.service';
import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAssetDto } from './dto/create-asset.dto';
import { AssetStatus, Prisma, UserRole } from '../../generated/prisma/client';
import { AssignedAssetDto } from './dto/assign.asset.dto';
import { AssetHistoryAction } from '../../generated/prisma/enums';
import { UpdateAssetStatusDto } from './dto/update-asset-status.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';

@Injectable()
export class AssetsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateAssetDto) {
    try {
      const asset = await this.prisma.asset.create({
        data: {
          assetTag: dto.assetTag,
          name: dto.name,
          description: dto.description,
          category: dto.category,
          serialNumber: dto.serialNumber,
          brand: dto.brand,
          model: dto.model,
          condition: dto.condition,
        },
      });

      return asset;
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Asset tag or serial number already exists',
        );
      }

      throw error;
    }
  }

  async findAll() {
    const assets = await this.prisma.asset.findMany({
      select: {
        id: true,
        assetTag: true,
        name: true,
        description: true,
        category: true,
        serialNumber: true,
        brand: true,
        model: true,
        status: true,
        condition: true,
        createdAt: true,
        updatedAt: true,
        assignedTo: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          }
        }
      }
    })
    return assets;
  }

  async update(id: number, dto: UpdateAssetDto) {
    const asset = await this.prisma.asset.findUnique({
      where: { id },
    });

    if (!asset) {
      throw new NotFoundException('Asset not found');
    }

    try {
      return await this.prisma.asset.update({
        where: { id },
        data: {
          assetTag: dto.assetTag,
          name: dto.name,
          description: dto.description,
          category: dto.category,
          serialNumber: dto.serialNumber,
          brand: dto.brand,
          model: dto.model,
          condition: dto.condition,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Asset tag or serial number already exists',
        );
      }

      throw error;
    }
  }

  async findOne(id: number) {
    const asset = await this.prisma.asset.findUnique({
      where: { id },
      include: {
        assignedTo: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    })

    if (!asset) {
      throw new NotFoundException('Asset not found')
    }

    return asset
  }

  
  async assign(id: number, dto: AssignedAssetDto, user: { id: number }) {
    const asset = await this.prisma.asset.findUnique({
      where: { id },
    });

    if (!asset) {
      throw new NotFoundException('Asset not found');
    }

    const assignee = await this.prisma.user.findFirst({
      where: {
        id: dto.assignedToId,
        role: UserRole.EMPLOYEE,
        isActive: true,
      },
    });

    if (!assignee) {
      throw new NotFoundException('Active employee not found');
    }

    if (asset.status !== AssetStatus.AVAILABLE) {
      throw new ConflictException('Asset is not available for assignment');
    }

    return this.prisma.$transaction(async (tx) => {
      const updatedAsset = await tx.asset.update({
        where: { id },
        data: {
          assignedToId: dto.assignedToId,
          status: AssetStatus.ASSIGNED,
        },
      });

      await tx.assetHistory.create({
        data: {
          action: AssetHistoryAction.ASSIGNED,
          assetId: id,
          employeeId: dto.assignedToId,
          performedById: user.id,
          previousStatus: asset.status,
          newStatus: AssetStatus.ASSIGNED,
        },
      });

      return updatedAsset;
    });
  }


  
  async unassign(id: number, user: { id: number }) {
    const asset = await this.prisma.asset.findUnique({
      where: { id },
    });

    if (!asset) {
      throw new NotFoundException('Asset does not exist');
    }

    if (asset.status !== AssetStatus.ASSIGNED || !asset.assignedToId) {
      throw new ConflictException('Asset is not assigned');
    }

    // Preserve the previous employee's ID
    const previousEmployeeId = asset.assignedToId;

    return this.prisma.$transaction(async (tx) => {
      const updatedAsset = await tx.asset.update({
        where: { id },
        data: {
          assignedToId: null,
          status: AssetStatus.AVAILABLE,
        },
      });

      await tx.assetHistory.create({
        data: {
          action: AssetHistoryAction.UNASSIGNED,
          assetId: id,
          employeeId: previousEmployeeId,
          performedById: user.id,
          previousStatus: asset.status,
          newStatus: AssetStatus.AVAILABLE,
        },
      });

      return updatedAsset;
    });
  }

  async getHistory(id: number) {
    const asset = await this.prisma.asset.findUnique({
      where: { id },
    })

    if (!asset) {
      throw new NotFoundException('Asset not found')
    }

    const history = await this.prisma.assetHistory.findMany({
      where: { assetId: id },
      include: {
        employee: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        performedBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })
    return history
  }

  async updateStatus(id: number, dto: UpdateAssetStatusDto, userId: number) {
    const asset = await this.prisma.asset.findUnique({
      where: { id },
    })

    if (!asset) {
      throw new NotFoundException('Not found')
    }

    if (asset.status === AssetStatus.ASSIGNED &&
      ( dto.status === AssetStatus.MAINTENANCE || dto.status === AssetStatus.RETIRED )) {
      throw new BadRequestException('Unassign the asset first')
    }

    if (asset.status === AssetStatus.RETIRED &&
      (dto.status === AssetStatus.AVAILABLE || dto.status === AssetStatus.MAINTENANCE)) {
        throw new BadRequestException('Retired assets cannot be reactivated')
    }

    if (dto.status === AssetStatus.ASSIGNED) {
      throw new BadRequestException('Use the assign endpoint to assign an asset')
    }

    if (asset.status === dto.status) {
      return asset;
    }

    return this.prisma.$transaction(async (tx) => {
      const updatedAsset = await tx.asset.update({
        where: { id: asset.id },
        data: { status: dto.status },
      })

      await tx.assetHistory.create({
        data: {
          action: AssetHistoryAction.STATUS_CHANGED,
          assetId: asset.id,
          employeeId: asset.assignedToId,
          performedById: userId,
          previousStatus: asset.status,
          newStatus: dto.status,
        },
      })

      return updatedAsset
    })
  }

  async findAvailable() {
    return this.prisma.asset.findMany({
      where: {
        status: AssetStatus.AVAILABLE,
      },
      select: {
        id: true,
        assetTag: true,
        name: true,
        category: true,
      },
      orderBy: {
        name: 'asc',
      },
    });
  }
}
