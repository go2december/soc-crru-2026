import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
} from 'class-validator';

const IDENTITY_CATEGORIES = [
  'HISTORY',
  'ARCHAEOLOGY',
  'CULTURE',
  'ARTS',
  'WISDOM',
] as const;

const ARTICLE_CATEGORIES = ['ACADEMIC', 'RESEARCH'] as const;
const ACTIVITY_TYPES = ['NEWS', 'EVENT', 'ANNOUNCEMENT'] as const;
const STAFF_GROUPS = ['ADVISOR', 'EXECUTIVE', 'COMMITTEE'] as const;

export class CreateArtifactDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsOptional()
  @IsString()
  content?: string | null;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  identityId?: number | null;

  @IsOptional()
  @IsEnum(IDENTITY_CATEGORIES)
  category?: (typeof IDENTITY_CATEGORIES)[number] | null;

  @IsOptional()
  @IsString()
  mediaType?: string | null;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  mediaUrls?: string[] | null;

  @IsOptional()
  @IsString()
  thumbnailUrl?: string | null;

  @IsOptional()
  @IsString()
  author?: string | null;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;
}

export class UpdateArtifactDto extends PartialType(CreateArtifactDto) {}

export class CreateArticleDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsString()
  slug: string;

  @IsOptional()
  @IsEnum(ARTICLE_CATEGORIES)
  category?: (typeof ARTICLE_CATEGORIES)[number];

  @IsOptional()
  @IsString()
  abstract?: string | null;

  @IsNotEmpty()
  @IsString()
  content: string;

  @IsOptional()
  @IsString()
  thumbnailUrl?: string | null;

  @IsOptional()
  @IsString()
  mediaType?: string | null;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  mediaUrls?: string[] | null;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[] | null;

  @IsOptional()
  @IsString()
  author?: string | null;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;

  @IsOptional()
  @IsString()
  publishedAt?: string | null;
}

export class UpdateArticleDto extends PartialType(CreateArticleDto) {}

export class CreateActivityDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsString()
  slug: string;

  @IsOptional()
  @IsEnum(ACTIVITY_TYPES)
  type?: (typeof ACTIVITY_TYPES)[number];

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsOptional()
  @IsString()
  content?: string | null;

  @IsOptional()
  @IsString()
  thumbnailUrl?: string | null;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  mediaUrls?: string[] | null;

  @IsOptional()
  @IsString()
  location?: string | null;

  @IsOptional()
  @IsString()
  eventDate?: string | null;

  @IsOptional()
  @IsString()
  eventEndDate?: string | null;

  @IsOptional()
  @IsString()
  author?: string | null;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[] | null;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;

  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;

  @IsOptional()
  @IsString()
  publishedAt?: string | null;
}

export class UpdateActivityDto extends PartialType(CreateActivityDto) {}

export class CreateChiangRaiStaffDto {
  @IsNotEmpty()
  @IsEnum(STAFF_GROUPS)
  staffGroup: (typeof STAFF_GROUPS)[number];

  @IsOptional()
  @IsString()
  title?: string | null;

  @IsNotEmpty()
  @IsString()
  firstName: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsOptional()
  @IsString()
  position?: string | null;

  @IsOptional()
  @IsString()
  academicTitle?: string | null;

  @IsOptional()
  @IsString()
  email?: string | null;

  @IsOptional()
  @IsString()
  imageUrl?: string | null;

  @IsOptional()
  @IsString()
  bio?: string | null;

  @IsOptional()
  @IsString()
  facultyStaffId?: string | null;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  sortOrder?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class UpdateChiangRaiStaffDto extends PartialType(
  CreateChiangRaiStaffDto,
) {}

export class ImportChiangRaiStaffDto {
  @IsNotEmpty()
  @IsString()
  facultyStaffId: string;

  @IsNotEmpty()
  @IsEnum(['EXECUTIVE', 'COMMITTEE'])
  staffGroup: 'EXECUTIVE' | 'COMMITTEE';

  @IsNotEmpty()
  @IsString()
  position: string;
}

export class UpdateChiangRaiConfigDto {
  @IsOptional()
  @IsString()
  heroBgUrl?: string | null;

  @IsOptional()
  @IsString()
  heroTitle?: string | null;

  @IsOptional()
  @IsString()
  heroSubtitle?: string | null;

  @IsOptional()
  @IsString()
  digitalArchiveBgUrl?: string | null;
}

export class CreateLearningSiteDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsString()
  slug: string;

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsNotEmpty()
  @IsString()
  content: string;

  @IsOptional()
  @IsString()
  thumbnailUrl?: string | null;

  @IsOptional()
  @IsString()
  mediaType?: string | null;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  mediaUrls?: string[] | null;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[] | null;

  @IsOptional()
  @IsString()
  author?: string | null;

  @IsOptional()
  @IsString()
  location?: string | null;

  @IsOptional()
  @IsUrl({ protocols: ['http', 'https'], require_protocol: true })
  mapUrl?: string | null;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;

  @IsOptional()
  @IsString()
  publishedAt?: string | null;
}

export class UpdateLearningSiteDto extends PartialType(CreateLearningSiteDto) {}
