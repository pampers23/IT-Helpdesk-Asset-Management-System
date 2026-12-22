import {
   Body, Controller, Get, Post, UseGuards, Patch,
   Param,
   ParseIntPipe,
   Query,
} from '@nestjs/common'
import { UsersService } from './users.service'
import { Roles } from '@/auth/decorators/roles.decorator'
import { UserRole } from 'generated/prisma/enums'
import { RolesGuard } from '@/auth/guards/roles.guard'
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard'
import { CreateUserDto } from './dto/create-user.dto'
import { UpdateUserDto } from './dto/update-user.dto'
import { CurrentUser } from '@/auth/decorators/current-user.decorator'
import { UpdateUserStatusDto } from './dto/update-user-status.dto'
import { QueryUsersDto } from './dto/query-users.dto'

@Controller('users')
export class UsersController {
   constructor(private readonly usersService: UsersService) { }

   @Post()
   @UseGuards(JwtAuthGuard, RolesGuard)
   @Roles(UserRole.ADMIN)
   create(@Body() dto: CreateUserDto) {
      return this.usersService.create(dto)
   }

   @Patch(':id')
   @UseGuards(JwtAuthGuard, RolesGuard)
   @Roles(UserRole.ADMIN)
   update(
   @Param('id', ParseIntPipe) id: number,
   @Body() dto: UpdateUserDto,
   ) {
   return this.usersService.update(id, dto)
   }

   @Patch(':id/status')
   @UseGuards(JwtAuthGuard, RolesGuard)
   @Roles(UserRole.ADMIN)
   updateStatus(
      @Param('id', ParseIntPipe) id: number,
      @Body() dto: UpdateUserStatusDto,
      @CurrentUser('id') currentUserId: number,
   ) {
   return this.usersService.updateStatus(
      id,
      dto.isActive,
      currentUserId,
   )
   }

   @Get()
   @UseGuards(JwtAuthGuard, RolesGuard)
   @Roles(UserRole.ADMIN)
   findAll(@Query() query: QueryUsersDto) {
      return this.usersService.findAll(query)
   }

   @Get(':id')
   @UseGuards(JwtAuthGuard, RolesGuard)
   @Roles(UserRole.ADMIN)
   findOne(@Param('id', ParseIntPipe) id: number) {
   return this.usersService.findOne(id)
   }
}
