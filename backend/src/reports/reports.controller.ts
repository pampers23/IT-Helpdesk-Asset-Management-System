import { Controller, Get, UseGuards } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/auth/guards/roles.guard';
import { Roles } from '@/auth/decorators/roles.decorator';
import { UserRole } from 'generated/prisma/client';
import { CurrentUser } from '@/auth/decorators/current-user.decorator';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('tickets')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.IT_TECHNICIAN)
  async getTicketStatistics(
    @CurrentUser('id') userId: number,
    @CurrentUser('role') userRole: UserRole
  ) {
    return this.reportsService.getTicketStatistics(userId, userRole)
  }

  @Get('assets')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.IT_TECHNICIAN)
  async getAssetStatistics() {
    return this.reportsService.getAssetStatistics()
  }

  @Get('maintenance')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.IT_TECHNICIAN)
  async getMaintenanceStatistics(
    @CurrentUser('id') userId: number,
    @CurrentUser('role') userRole: UserRole
  ) {
    return this.reportsService.getMaintenanceStatistics(userId, userRole)
  }
}
