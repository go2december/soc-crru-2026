import {
  IsString,
  IsOptional,
  IsBoolean,
  IsInt,
  IsArray,
  IsObject,
} from 'class-validator';
import type {
  CoreValueItem,
  MissionItem,
  DeputyDeanItem,
  DeanOfficeUnitItem,
  StructureSection,
  StrategicPlanItem,
  StudentClubData,
} from 'db/database';

export class UpdateSiteSettingsDto {
  @IsOptional()
  @IsString()
  announcementText?: string;

  @IsOptional()
  @IsString()
  announcementLink?: string;

  @IsOptional()
  @IsBoolean()
  isAnnouncementActive?: boolean;

  @IsOptional()
  @IsInt()
  manualProgramsCount?: number | null;

  @IsOptional()
  @IsString()
  aboutImageUrl?: string | null;

  @IsOptional()
  @IsString()
  historyFoundedYear?: string;

  @IsOptional()
  @IsString()
  historyContentTh?: string;

  @IsOptional()
  @IsString()
  philosophyTh?: string;

  @IsOptional()
  @IsString()
  visionTh?: string;

  @IsOptional()
  @IsString()
  identityTh?: string;

  @IsOptional()
  @IsString()
  uniquenessTh?: string;

  @IsOptional()
  @IsArray()
  coreValues?: CoreValueItem[];

  @IsOptional()
  @IsArray()
  missions?: MissionItem[];

  @IsOptional()
  @IsArray()
  structureDeputies?: DeputyDeanItem[];

  @IsOptional()
  @IsArray()
  structureOfficeUnits?: DeanOfficeUnitItem[];

  @IsOptional()
  @IsArray()
  structureSections?: StructureSection[];

  @IsOptional()
  @IsArray()
  strategicPlans?: StrategicPlanItem[];

  @IsOptional()
  @IsObject()
  studentClubData?: StudentClubData;
}
