
import { IsEnum, IsOptional, IsString } from "class-validator";
import { MaintenanceStatus } from "../../../generated/prisma/enums";

export class UpdateMaintenanceStatusDto {
  @IsEnum(MaintenanceStatus)
  status: MaintenanceStatus;

  @IsOptional()
  @IsString()
  resolutionNotes?: string;
}
