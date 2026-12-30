import { IsArray, IsEmail, IsOptional, IsString } from 'class-validator';

/**
 * Fields that an authenticated staff member is allowed to update on their own profile.
 * Position, department, staffType, executive status, and userId remain Admin-controlled.
 */
export class UpdateSelfStaffDto {
  @IsEmail()
  @IsOptional()
  contactEmail?: string;

  @IsArray()
  @IsOptional()
  education?: { level: 'BACHELOR' | 'MASTER' | 'DOCTORAL'; detail: string }[];

  @IsString()
  @IsOptional()
  googleScholarUrl?: string;

  @IsString()
  @IsOptional()
  orcidId?: string;

  @IsString()
  @IsOptional()
  scopusAuthorId?: string;

  @IsString()
  @IsOptional()
  openalexAuthorId?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  expertise?: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  shortBios?: string[];

  @IsString()
  @IsOptional()
  imageUrl?: string;

  @IsString()
  @IsOptional()
  bio?: string;
}
