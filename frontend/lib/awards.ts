export type AwardCategory = 'WORK' | 'STAFF' | 'STUDENT';
export type AwardLevel =
  | 'INTERNATIONAL'
  | 'NATIONAL'
  | 'REGIONAL'
  | 'UNIVERSITY'
  | 'FACULTY';
export type AwardRecipientType = 'RECIPIENT' | 'ADVISOR';

export interface AwardRecipient {
  id?: number;
  awardId?: string;
  recipientType: AwardRecipientType;
  staffId: string | null;
  recipientName: string;
  role: string | null;
  sortOrder?: number;
  staffImageUrl?: string | null;
  staffDepartmentId?: number | null;
}

export interface AwardDepartment {
  id: number;
  nameTh: string;
  nameEn: string | null;
}

export interface AwardItem {
  id: string;
  title: string;
  category: AwardCategory;
  awardYear: number;
  awardLevel: AwardLevel;
  issuingOrganization: string | null;
  awardDate: string | null;
  departmentId: number | null;
  department?: AwardDepartment | null;
  description: string | null;
  coverImage: string | null;
  galleryImages: string[];
  attachmentUrl: string | null;
  externalUrl: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
  recipients: AwardRecipient[];
  staffEntries?: Array<{
    awardId: string;
    recipientType: AwardRecipientType;
    role: string | null;
  }>;
}

export interface AwardsListResponse {
  items: AwardItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  availableYears: number[];
}

export const AWARD_CATEGORY_LABELS: Record<AwardCategory, string> = {
  WORK: 'ผลงานดีเด่น',
  STAFF: 'บุคลากรดีเด่น',
  STUDENT: 'นักศึกษาดีเด่น',
};

export const AWARD_LEVEL_LABELS: Record<AwardLevel, string> = {
  INTERNATIONAL: 'ระดับนานาชาติ',
  NATIONAL: 'ระดับชาติ',
  REGIONAL: 'ระดับภูมิภาค',
  UNIVERSITY: 'ระดับมหาวิทยาลัย',
  FACULTY: 'ระดับคณะ',
};

export function formatRecipientsSummary(
  recipients: AwardRecipient[],
  type: AwardRecipientType = 'RECIPIENT',
): string {
  const filtered = recipients.filter((r) => r.recipientType === type);
  if (filtered.length === 0) return 'ไม่ระบุ';
  if (filtered.length === 1) return filtered[0].recipientName;
  return `${filtered[0].recipientName} และคณะ (${filtered.length} คน)`;
}
