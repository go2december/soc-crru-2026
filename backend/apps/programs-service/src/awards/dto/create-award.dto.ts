import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class AwardRecipientDto {
  @IsOptional()
  @IsEnum(['RECIPIENT', 'ADVISOR'])
  recipientType?: 'RECIPIENT' | 'ADVISOR';

  @IsOptional()
  @IsUUID()
  staffId?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  recipientName?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  role?: string | null;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  sortOrder?: number;
}

export class CreateAwardDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  title: string;

  @IsEnum(['WORK', 'STAFF', 'STUDENT'])
  category: 'WORK' | 'STAFF' | 'STUDENT';

  @Type(() => Number)
  @IsInt()
  @Min(2400)
  @Max(2700)
  awardYear: number;

  @IsOptional()
  @IsEnum(['INTERNATIONAL', 'NATIONAL', 'REGIONAL', 'UNIVERSITY', 'FACULTY'])
  awardLevel?: 'INTERNATIONAL' | 'NATIONAL' | 'REGIONAL' | 'UNIVERSITY' | 'FACULTY';

  @IsOptional()
  @IsString()
  @MaxLength(255)
  issuingOrganization?: string | null;

  @IsOptional()
  @IsDateString()
  awardDate?: string | null;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  departmentId?: number | null;

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsOptional()
  @IsString()
  coverImage?: string | null;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  galleryImages?: string[];

  @IsOptional()
  @IsString()
  attachmentUrl?: string | null;

  @IsOptional()
  @IsString()
  externalUrl?: string | null;

  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  displayOrder?: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AwardRecipientDto)
  recipients?: AwardRecipientDto[];
}
