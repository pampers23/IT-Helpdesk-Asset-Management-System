import { IsBoolean, IsEnum, IsOptional, IsString, IsInt, Min } from 'class-validator'
import { Transform } from 'class-transformer'
import { Type } from 'class-transformer'
import { UserRole } from '../../../generated/prisma/enums'

export class QueryUsersDto {
  @IsOptional()
  @IsString()
  search?: string

  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole

  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true') return true
    if (value === 'false') return false
    return value
  })
  @IsBoolean()
  isActive?: boolean

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10
}