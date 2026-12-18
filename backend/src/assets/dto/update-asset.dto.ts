import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator'
import { AssetCategory, AssetCondition } from '../../../generated/prisma/enums'

export class UpdateAssetDto {
  @IsString()
  @IsNotEmpty()
  assetTag!: string

  @IsString()
  @IsNotEmpty()
  name!: string

  @IsEnum(AssetCategory)
  category!: AssetCategory

  @IsEnum(AssetCondition)
  condition!: AssetCondition

  @IsOptional()
  @IsString()
  description?: string

  @IsOptional()
  @IsString()
  serialNumber?: string

  @IsOptional()
  @IsString()
  brand?: string

  @IsOptional()
  @IsString()
  model?: string
}