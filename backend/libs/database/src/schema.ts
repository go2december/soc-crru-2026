import {
  pgTable,
  uuid,
  varchar,
  text,
  integer,
  boolean,
  decimal,
  numeric,
  timestamp,
  pgEnum,
  jsonb,
  index,
  uniqueIndex,
  primaryKey,
  real,
  serial,
} from 'drizzle-orm/pg-core';

// ------------------------------------------
// Enums
// ------------------------------------------

export const userRoleEnum = pgEnum('user_role', [
  'ADMIN',
  'EDITOR',
  'STAFF',
  'GUEST',
]);
export const degreeLevelEnum = pgEnum('degree_level', [
  'BACHELOR',
  'MASTER',
  'PHD',
]);
export const projectStatusEnum = pgEnum('project_status', [
  'ONGOING',
  'COMPLETED',
  'PUBLISHED',
  'CANCELLED',
]);
export const memberRoleEnum = pgEnum('member_role', [
  'HEAD',
  'CO_RESEARCHER',
  'ADVISOR',
  'ASSISTANT',
  'EXTERNAL_EXPERT',
]);
export const newsCategoryEnum = pgEnum('news_category', [
  'NEWS',
  'EVENT',
  'ANNOUNCE',
  'JOB',
]);

// Staff-related Constants
export const staffTypeEnum = pgEnum('staff_type', ['ACADEMIC', 'SUPPORT']);
export const resumeRequestStatusEnum = pgEnum('resume_request_status', [
  'PENDING',
  'APPROVED',
  'REJECTED',
  'SENT',
]);

// Publication & Approval Workflow Enum
export const publicationStatusEnum = pgEnum('publication_status', [
  'DRAFT',
  'PENDING_REVIEW',
  'APPROVED',
  'PUBLISHED',
  'REJECTED',
]);

// ------------------------------------------
// 1. Organization (ตาม Excel Schema)
// ------------------------------------------

export const departments = pgTable('departments', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  nameTh: varchar('name_th', { length: 255 }).notNull(),
  nameEn: varchar('name_en', { length: 255 }),
  isAcademicUnit: boolean('is_academic_unit').default(true).notNull(), // สาขาวิชา vs หน่วยงานสนับสนุน
});

// ------------------------------------------
// 2. Users & IAM (Google OAuth for @crru.ac.th)
// ------------------------------------------

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  googleId: varchar('google_id', { length: 255 }).unique(), // Google OAuth ID
  name: varchar('name', { length: 255 }), // ชื่อจาก Google
  avatar: varchar('avatar', { length: 500 }), // รูปโปรไฟล์จาก Google
  passwordHash: varchar('password_hash', { length: 255 }), // Optional: สำหรับ local auth
  departmentId: integer('department_id').references(() => departments.id), // สังกัด/สาขาวิชา (สำหรับกำหนด Scope)
  // role: userRoleEnum('role').default('STAFF').notNull(), // OLD
  roles: text('roles').array().default(['STAFF']).notNull(), // NEW: Multiple Roles
  isActive: boolean('is_active').default(true).notNull(),
  lastLoginAt: timestamp('last_login_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const academicPositions = pgTable('academic_positions', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  nameTh: varchar('name_th', { length: 255 }).notNull(),
  nameEn: varchar('name_en', { length: 255 }),
  sortOrder: integer('sort_order').default(0).notNull(),
});

export const adminPositions = pgTable('admin_positions', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  nameTh: varchar('name_th', { length: 255 }).notNull(),
  nameEn: varchar('name_en', { length: 255 }),
  sortOrder: integer('sort_order').default(0).notNull(),
});

export const staffProfiles = pgTable('staff_profiles', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id), // Optional: ไม่บังคับเชื่อมโยง user account
  departmentId: integer('department_id')
    .notNull()
    .references(() => departments.id),

  // ข้อมูลพื้นฐาน (Common) - ภาษาไทย
  prefixTh: varchar('prefix_th', { length: 50 }),
  firstNameTh: varchar('first_name_th', { length: 100 }).notNull(),
  lastNameTh: varchar('last_name_th', { length: 100 }).notNull(),

  // ข้อมูลพื้นฐาน (Common) - ภาษาอังกฤษ
  prefixEn: varchar('prefix_en', { length: 50 }),
  firstNameEn: varchar('first_name_en', { length: 100 }),
  lastNameEn: varchar('last_name_en', { length: 100 }),

  // ประเภทบุคลากร
  staffType: staffTypeEnum('staff_type').default('ACADEMIC').notNull(),

  // ตำแหน่งวิชาการ (สำหรับสายวิชาการเท่านั้น)
  academicPositionId: integer('academic_position_id').references(
    () => academicPositions.id,
  ),

  // ตำแหน่งบริหาร (ทั้งสายวิชาการและสนับสนุน ถ้ามี)
  adminPositionId: integer('admin_position_id').references(
    () => adminPositions.id,
  ),

  // วุฒิการศึกษา (รองรับหลายวุฒิ)
  education: jsonb('education').$type<
    {
      level: 'BACHELOR' | 'MASTER' | 'DOCTORAL';
      detail: string; // e.g. "ศศ.บ. (สังคมวิทยา) มหาวิทยาลัยเชียงใหม่"
    }[]
  >(),

  // ข้อมูลติดต่อ
  contactEmail: varchar('contact_email', { length: 255 }),

  // เชื่อมโยงข้อมูลนักวิจัยและผลงานวิชาการ
  googleScholarUrl: varchar('google_scholar_url', { length: 500 }),
  orcidId: varchar('orcid_id', { length: 100 }),
  scopusAuthorId: varchar('scopus_author_id', { length: 100 }),
  openalexAuthorId: varchar('openalex_author_id', { length: 100 }),
  openalexSyncedAt: timestamp('openalex_synced_at'),

  // ข้อมูลเพิ่มเติม
  expertise: text('expertise').array(),
  imageUrl: varchar('image_url', { length: 500 }),
  bio: text('bio'),
  shortBios: text('short_bios').array(),
  sortOrder: integer('sort_order').default(0).notNull(), // สำหรับเรียงลำดับการแสดงผล
  isExecutive: boolean('is_executive').default(false).notNull(), // สถานะผู้บริหาร (แยกจากประเภทบุคลากร)
});

export const staffPublications = pgTable(
  'staff_publications',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    staffProfileId: uuid('staff_profile_id')
      .notNull()
      .references(() => staffProfiles.id, { onDelete: 'cascade' }),
    openalexWorkId: varchar('openalex_work_id', { length: 100 }).notNull(),
    doi: varchar('doi', { length: 255 }),
    title: text('title').notNull(),
    publicationYear: integer('publication_year'),
    publicationDate: varchar('publication_date', { length: 20 }),
    journalName: varchar('journal_name', { length: 500 }),
    type: varchar('type', { length: 100 }),
    citedByCount: integer('cited_by_count').default(0).notNull(),
    isOa: boolean('is_oa').default(false).notNull(),
    oaUrl: varchar('oa_url', { length: 1000 }),
    authors: jsonb('authors').$type<string[]>(),
    syncedAt: timestamp('synced_at').defaultNow().notNull(),
  },
  (table) => ({
    staffWorkUniqueIdx: uniqueIndex('staff_publications_staff_work_idx').on(
      table.staffProfileId,
      table.openalexWorkId,
    ),
    staffProfileIdx: index('staff_publications_staff_id_idx').on(
      table.staffProfileId,
    ),
  }),
);

export const staffResumeRequests = pgTable('staff_resume_requests', {
  id: uuid('id').primaryKey().defaultRandom(),
  staffId: uuid('staff_id')
    .notNull()
    .references(() => staffProfiles.id, { onDelete: 'cascade' }),
  requesterName: varchar('requester_name', { length: 255 }).notNull(),
  organization: varchar('organization', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  phone: varchar('phone', { length: 50 }),
  purpose: varchar('purpose', { length: 100 }).notNull(),
  notes: text('notes'),
  status: resumeRequestStatusEnum('status').default('PENDING').notNull(),
  approvedBy: uuid('approved_by').references(() => users.id),
  rejectionReason: text('rejection_reason'),
  sentAt: timestamp('sent_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ------------------------------------------
// 3. Academics (Degrees & Short Courses)
// ------------------------------------------

export interface ProgramConcentration {
  code: string;
  title: string;
  titleEn?: string;
  degreeTitle?: string;
  description: string;
  bannerUrl?: string;
  highlights?: {
    title: string;
    description: string;
    icon?: string;
  }[];
  careers?: string[];
  structure?: {
    totalCredits: number;
    general: number;
    major: number;
    freeElective: number;
  };
  curriculumUrl?: string;
  youtubeVideoUrl?: string;
  facebookVideoUrl?: string;
}

export const programs = pgTable('programs', {
  id: uuid('id').primaryKey().defaultRandom(),
  departmentId: integer('department_id').references(() => departments.id), // สังกัดสาขาวิชา
  code: varchar('code', { length: 50 }).notNull().unique(),
  nameTh: varchar('name_th', { length: 255 }).notNull(),
  degreeTitleTh: varchar('degree_title_th', { length: 255 }), // e.g. "ศิลปศาสตรบัณฑิต (สังคมศาสตร์)"
  degreeTitleEn: varchar('degree_title_en', { length: 255 }),
  degreeLevel: degreeLevelEnum('degree_level').notNull(),
  bannerUrl: varchar('banner_url', { length: 500 }),
  curriculumUrl: varchar('curriculum_url', { length: 500 }),
  description: text('description'),

  // JSONB Structures
  structure: jsonb('structure').$type<{
    totalCredits: number;
    general: number;
    major: number;
    freeElective: number;
  }>(),

  careers: text('careers').array(),

  highlights: jsonb('highlights').$type<
    {
      title: string;
      description: string;
      icon?: string;
    }[]
  >(),

  concentrations: jsonb('concentrations').$type<ProgramConcentration[]>(),

  isActive: boolean('is_active').default(true).notNull(),

  // PR Media enhancements
  galleryImages: text('gallery_images').array(),
  attachments: jsonb('attachments').$type<
    {
      originalName: string;
      fileUrl: string;
      mimeType?: string;
      size?: number;
    }[]
  >(),
  youtubeVideoUrl: varchar('youtube_video_url', { length: 500 }),
  facebookVideoUrl: varchar('facebook_video_url', { length: 500 }),
  socialLinks: jsonb('social_links').$type<{
    facebook?: string;
    tiktok?: string;
    instagram?: string;
    youtube?: string;
    line?: string;
  }>(),
  admissionStatus: varchar('admission_status', { length: 255 }).default(
    'เปิดรับสมัครตรง (มีสิทธิ์ยื่นกู้ยืม กยศ.)',
  ),
});

export const trackTypeEnum = pgEnum('track_type', [
  'CONCENTRATION', // แขนงวิชา
  'MAJOR', // วิชาเอก
  'MINOR', // วิชาโท
]);

export const studyPlanTypeEnum = pgEnum('study_plan_type', [
  'REGULAR_4YR', // แผน 4 ปี ปกติ
  'TRANSFER_2YR', // แผนเทียบโอน / 2 ปีหลัง
  'GRADUATE', // แผนบัณฑิตศึกษา (ป.โท / ป.เอก)
]);

export const programTracks = pgTable('program_tracks', {
  id: uuid('id').primaryKey().defaultRandom(),
  programId: uuid('program_id')
    .notNull()
    .references(() => programs.id, { onDelete: 'cascade' }),
  code: varchar('code', { length: 100 }).notNull(),
  nameTh: varchar('name_th', { length: 255 }).notNull(),
  nameEn: varchar('name_en', { length: 255 }),
  trackType: trackTypeEnum('track_type').default('MAJOR').notNull(),
  studyPlanType: studyPlanTypeEnum('study_plan_type')
    .default('REGULAR_4YR')
    .notNull(),
  degreeTitleTh: varchar('degree_title_th', { length: 255 }),
  degreeTitleEn: varchar('degree_title_en', { length: 255 }),
  description: text('description'),
  structure: jsonb('structure').$type<{
    totalCredits: number;
    general: number;
    major: number;
    freeElective: number;
  }>(),
  careers: text('careers').array(),
  highlights: jsonb('highlights').$type<
    {
      title: string;
      description: string;
      icon?: string;
    }[]
  >(),
  bannerUrl: varchar('banner_url', { length: 500 }),
  curriculumUrl: varchar('curriculum_url', { length: 500 }),
  youtubeVideoUrl: varchar('youtube_video_url', { length: 500 }),
  facebookVideoUrl: varchar('facebook_video_url', { length: 500 }),
  socialLinks: jsonb('social_links').$type<{
    facebook?: string;
    tiktok?: string;
    instagram?: string;
    youtube?: string;
    line?: string;
  }>(),
  galleryImages: text('gallery_images').array(),
  attachments: jsonb('attachments').$type<
    {
      originalName: string;
      fileUrl: string;
      mimeType?: string;
      size?: number;
    }[]
  >(),
  sortOrder: integer('sort_order').default(0).notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  admissionStatus: varchar('admission_status', { length: 255 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const programInstructorRoleEnum = pgEnum('program_instructor_role', [
  'CHAIR', // ประธาน
  'MEMBER', // อาจารย์ประจำหลักสูตร
]);

export const programInstructors = pgTable('program_instructors', {
  id: uuid('id').primaryKey().defaultRandom(),
  programId: uuid('program_id')
    .notNull()
    .references(() => programs.id, { onDelete: 'cascade' }),
  staffId: uuid('staff_id')
    .notNull()
    .references(() => staffProfiles.id, { onDelete: 'cascade' }),
  role: programInstructorRoleEnum('role').default('MEMBER').notNull(),
  sortOrder: integer('sort_order').default(0).notNull(),
});

export const shortCourses = pgTable('short_courses', {
  id: uuid('id').primaryKey().defaultRandom(),
  departmentId: integer('department_id').references(() => departments.id), // สังกัดสาขาวิชา
  code: varchar('code', { length: 50 }),
  title: varchar('title', { length: 255 }).notNull(),
  category: varchar('category', { length: 100 }),
  description: text('description'),
  instructorName: varchar('instructor_name', { length: 255 }),
  coverImageUrl: varchar('cover_image_url', { length: 500 }),
  durationHours: integer('duration_hours').default(0).notNull(),
  creditBankValue: integer('credit_bank_value').default(0).notNull(),
  isOnline: boolean('is_online').default(false).notNull(),
  price: decimal('price', { precision: 10, scale: 2 }).default('0').notNull(),
  lifelongUrl: varchar('lifelong_url', { length: 500 }),
  isCreditBank: boolean('is_credit_bank').default(true).notNull(),
  status: varchar('status', { length: 50 }).default('OPEN').notNull(),
  sortOrder: integer('sort_order').default(0).notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  admissionStatus: varchar('admission_status', { length: 255 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ------------------------------------------
// 4. Research & Innovation
// ------------------------------------------

export const researchProjects = pgTable(
  'research_projects',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    departmentId: integer('department_id').references(() => departments.id), // สังกัดสาขาวิชา/หน่วยงาน
    slug: varchar('slug', { length: 255 }).notNull().unique(),
    titleTh: varchar('title_th', { length: 500 }).notNull(),
    titleEn: varchar('title_en', { length: 500 }),
    abstractTh: text('abstract_th'),
    abstractEn: text('abstract_en'),
    year: integer('year').notNull(),
    budget: decimal('budget', { precision: 12, scale: 2 }),
    isBudgetPublic: boolean('is_budget_public').default(false).notNull(),
    fundingSource: varchar('funding_source', { length: 255 }),
    status: projectStatusEnum('status').default('ONGOING').notNull(),
    isSocialService: boolean('is_social_service').default(false).notNull(),
    isCommercial: boolean('is_commercial').default(false).notNull(),
    coverImageUrl: varchar('cover_image_url', { length: 500 }),
    keywords: text('keywords').array(),
    isPublished: boolean('is_published').default(true).notNull(),
    publishedAt: timestamp('published_at'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => {
    return {
      slugIdx: index('research_projects_slug_idx').on(table.slug),
      titleThIdx: index('research_projects_title_th_idx').on(table.titleTh),
      yearIdx: index('research_projects_year_idx').on(table.year),
      statusIdx: index('research_projects_status_idx').on(table.status),
      isPublishedIdx: index('research_projects_is_published_idx').on(
        table.isPublished,
      ),
      fundingSourceIdx: index('research_projects_funding_source_idx').on(
        table.fundingSource,
      ),
      publishedAtIdx: index('research_projects_published_at_idx').on(
        table.publishedAt,
      ),
    };
  },
);

export const projectMembers = pgTable(
  'project_members',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    projectId: uuid('project_id')
      .notNull()
      .references(() => researchProjects.id, { onDelete: 'cascade' }),
    staffProfileId: uuid('staff_profile_id').references(
      () => staffProfiles.id,
      {
        onDelete: 'set null',
      },
    ),
    externalName: varchar('external_name', { length: 255 }),
    role: memberRoleEnum('role').default('CO_RESEARCHER').notNull(),
    organization: varchar('organization', { length: 255 }),
    positionTitle: varchar('position_title', { length: 255 }),
    sortOrder: integer('sort_order').default(0).notNull(),
  },
  (table) => {
    return {
      projectIdx: index('project_members_project_id_idx').on(table.projectId),
      staffProfileIdx: index('project_members_staff_profile_id_idx').on(
        table.staffProfileId,
      ),
      roleIdx: index('project_members_role_idx').on(table.role),
      sortOrderIdx: index('project_members_sort_order_idx').on(table.sortOrder),
    };
  },
);

export const projectLocations = pgTable(
  'project_locations',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    projectId: uuid('project_id')
      .notNull()
      .references(() => researchProjects.id, { onDelete: 'cascade' }),
    subDistrict: varchar('sub_district', { length: 100 }),
    district: varchar('district', { length: 100 }),
    province: varchar('province', { length: 100 }).default('เชียงราย'),
    lat: real('lat'),
    lng: real('lng'),
  },
  (table) => {
    return {
      projectIdx: index('project_locations_project_id_idx').on(table.projectId),
      provinceIdx: index('project_locations_province_idx').on(table.province),
      districtIdx: index('project_locations_district_idx').on(table.district),
    };
  },
);

export const projectSdgs = pgTable(
  'project_sdgs',
  {
    projectId: uuid('project_id')
      .notNull()
      .references(() => researchProjects.id, { onDelete: 'cascade' }),
    sdgId: integer('sdg_id').notNull(),
  },
  (table) => {
    return {
      pk: primaryKey({ columns: [table.projectId, table.sdgId] }),
      sdgIdx: index('project_sdgs_sdg_id_idx').on(table.sdgId),
    };
  },
);

export const researchOutputs = pgTable(
  'research_outputs',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    projectId: uuid('project_id')
      .notNull()
      .references(() => researchProjects.id, { onDelete: 'cascade' }),
    outputType: varchar('output_type', { length: 100 }),
    title: text('title').notNull(),
    journalName: varchar('journal_name', { length: 500 }),
    publicationDate: timestamp('publication_date'),
    volume: varchar('volume', { length: 50 }),
    issue: varchar('issue', { length: 50 }),
    pages: varchar('pages', { length: 50 }),
    citation: text('citation'),
    doiUrl: varchar('doi_url', { length: 500 }),
    tciUrl: varchar('tci_url', { length: 500 }),
    externalUrl: varchar('external_url', { length: 500 }),
    tier: varchar('tier', { length: 50 }),
  },
  (table) => {
    return {
      projectIdx: index('research_outputs_project_id_idx').on(table.projectId),
      publicationDateIdx: index('research_outputs_publication_date_idx').on(
        table.publicationDate,
      ),
      outputTypeIdx: index('research_outputs_output_type_idx').on(
        table.outputType,
      ),
    };
  },
);

export const researchAttachments = pgTable(
  'research_attachments',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    projectId: uuid('project_id')
      .notNull()
      .references(() => researchProjects.id, { onDelete: 'cascade' }),
    fileName: varchar('file_name', { length: 255 }).notNull(),
    fileType: varchar('file_type', { length: 50 }),
    fileUrl: varchar('file_url', { length: 500 }).notNull(),
    downloadCount: integer('download_count').default(0).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => {
    return {
      projectIdx: index('research_attachments_project_id_idx').on(
        table.projectId,
      ),
      fileTypeIdx: index('research_attachments_file_type_idx').on(
        table.fileType,
      ),
      createdAtIdx: index('research_attachments_created_at_idx').on(
        table.createdAt,
      ),
    };
  },
);

// ------------------------------------------
// 5. Content Management (CMS)
// ------------------------------------------

export const news = pgTable('news', {
  id: uuid('id').primaryKey().defaultRandom(),
  departmentId: integer('department_id').references(() => departments.id), // สังกัดสาขาวิชา/หน่วยงาน (optional)
  title: varchar('title', { length: 500 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  content: text('content').notNull(),
  category: newsCategoryEnum('category').notNull(),
  thumbnailUrl: varchar('thumbnail_url', { length: 500 }),
  mediaUrls: text('media_urls').array(),
  attachments: jsonb('attachments').$type<
    {
      originalName: string;
      fileUrl: string;
      mimeType?: string;
      size?: number;
    }[]
  >(),
  publicationStatus: publicationStatusEnum('publication_status')
    .default('DRAFT')
    .notNull(), // DRAFT -> PENDING_REVIEW -> APPROVED / REJECTED -> PUBLISHED
  isPublished: boolean('is_published').default(false).notNull(),
  publishedAt: timestamp('published_at'),
  authorId: uuid('author_id').references(() => users.id),
  reviewerId: uuid('reviewer_id').references(() => users.id), // ผู้ตรวจสอบ/อนุมัติ
  reviewedAt: timestamp('reviewed_at'),
  rejectReason: text('reject_reason'), // เหตุผลกรณีส่งกลับแก้ไข
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const banners = pgTable('banners', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  title: varchar('title', { length: 255 }),
  subtitle: text('subtitle'),
  badgeText: varchar('badge_text', { length: 100 }),
  imageUrl: varchar('image_url', { length: 500 }).notNull(),
  linkUrl: varchar('link_url', { length: 500 }),
  order: integer('order').default(0).notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  startDate: timestamp('start_date'),
  endDate: timestamp('end_date'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ------------------------------------------
// 5.5 Admissions (Admissions Center)
// ------------------------------------------

export const admissionScheduleStatusEnum = pgEnum('admission_schedule_status', [
  'CLOSED',
  'OPEN',
  'UPCOMING',
  'ALWAYS',
]);

export const admissionConfig = pgTable('admission_config', {
  id: integer('id').primaryKey().default(1),
  youtubeVideoUrl: varchar('youtube_video_url', { length: 500 }),
  brochureUrl: varchar('brochure_url', { length: 500 }),
  bachelorLink: varchar('bachelor_link', { length: 500 }),
  graduateLink: varchar('graduate_link', { length: 500 }),
  tableTitle: varchar('table_title', { length: 255 }).default(
    'ตารางรอบรับสมัคร ประจำปีการศึกษา 2569',
  ),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const admissionSchedules = pgTable('admission_schedules', {
  id: uuid('id').primaryKey().defaultRandom(),
  roundName: varchar('round_name', { length: 255 }).notNull(),
  description: varchar('description', { length: 500 }),
  period: varchar('period', { length: 255 }).notNull(),
  channel: varchar('channel', { length: 255 }).notNull(),
  status: admissionScheduleStatusEnum('status').default('UPCOMING').notNull(),
  link: varchar('link', { length: 500 }),
  sortOrder: integer('sort_order').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const admissionDocuments = pgTable('admission_documents', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: varchar('title', { length: 500 }).notNull(),
  fileUrl: varchar('file_url', { length: 500 }).notNull(),
  sortOrder: integer('sort_order').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ------------------------------------------
// 6. Chiang Rai Studies Center (Microservice)
// ------------------------------------------

export const chiangRaiIdentityCategoryEnum = pgEnum('cr_identity_category', [
  'HISTORY', // ประวัติศาสตร์
  'ARCHAEOLOGY', // โบราณคดี
  'CULTURE', // วัฒนธรรม ความเชื่อ
  'ARTS', // ศิลปะการแสดง
  'WISDOM', // ภูมิปัญญาท้องถิ่น
]);

export const chiangRaiIdentities = pgTable('chiang_rai_identities', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  code: chiangRaiIdentityCategoryEnum('code').notNull().unique(),
  nameTh: varchar('name_th', { length: 255 }).notNull(),
  nameEn: varchar('name_en', { length: 255 }),
  description: text('description'),
  imageUrl: varchar('image_url', { length: 500 }),
});

export const chiangRaiArtifacts = pgTable(
  'chiang_rai_artifacts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    title: varchar('title', { length: 500 }).notNull(),
    description: text('description'), // Short intro
    content: text('content'), // Full detail or Markdown
    identityId: integer('identity_id').references(() => chiangRaiIdentities.id),
    category: chiangRaiIdentityCategoryEnum('category'), // Denormalized for easier query

    // Media support
    mediaType: varchar('media_type', { length: 50 }).default('IMAGE'), // IMAGE, VIDEO, AUDIO, 3D
    mediaUrls: text('media_urls').array(), // List of related media
    thumbnailUrl: varchar('thumbnail_url', { length: 500 }),

    author: varchar('author', { length: 255 }),
    isPublished: boolean('is_published').default(true),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
  },
  (table) => {
    return {
      titleIdx: index('cr_artifacts_title_idx').on(table.title),
      categoryIdx: index('cr_artifacts_category_idx').on(table.category),
      createdAtIdx: index('cr_artifacts_created_at_idx').on(table.createdAt),
    };
  },
);

export const chiangRaiArticleCategoryEnum = pgEnum('cr_article_category', [
  'ACADEMIC', // บทความวิชาการ
  'RESEARCH', // งานวิจัย
]);

export const chiangRaiArticles = pgTable(
  'chiang_rai_articles',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    title: varchar('title', { length: 500 }).notNull(),
    slug: varchar('slug', { length: 255 }).notNull().unique(),
    category: chiangRaiArticleCategoryEnum('category')
      .notNull()
      .default('ACADEMIC'),
    abstract: text('abstract'),
    content: text('content').notNull(),
    thumbnailUrl: varchar('thumbnail_url', { length: 500 }),

    // Media support
    mediaType: varchar('media_type', { length: 50 }).default('IMAGE'), // IMAGE, PDF
    mediaUrls: text('media_urls').array(), // List of related media

    tags: text('tags').array(),
    author: varchar('author', { length: 255 }),

    isPublished: boolean('is_published').default(true),
    publishedAt: timestamp('published_at').defaultNow(),
    createdAt: timestamp('created_at').defaultNow(),
  },
  (table) => {
    return {
      titleIdx: index('cr_articles_title_idx').on(table.title),
      publishedAtIdx: index('cr_articles_published_at_idx').on(
        table.publishedAt,
      ),
      categoryIdx: index('cr_articles_category_idx').on(table.category),
    };
  },
);

// Learning Sites Blog (แหล่งเรียนรู้ทางวัฒนธรรม) - Same structure as Articles (without category)
export const chiangRaiLearningSites = pgTable(
  'chiang_rai_learning_sites',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    title: varchar('title', { length: 500 }).notNull(),
    slug: varchar('slug', { length: 255 }).notNull().unique(),
    description: text('description'), // คำอธิบายสั้น (เหมือน abstract)
    content: text('content').notNull(), // เนื้อหาเต็ม

    // Media support (เหมือน articles)
    thumbnailUrl: varchar('thumbnail_url', { length: 500 }),
    mediaType: varchar('media_type', { length: 50 }).default('IMAGE'),
    mediaUrls: text('media_urls').array(),

    tags: text('tags').array(),
    author: varchar('author', { length: 255 }),
    location: varchar('location', { length: 500 }),
    mapUrl: text('map_url'),

    isPublished: boolean('is_published').default(true),
    publishedAt: timestamp('published_at').defaultNow(),
    createdAt: timestamp('created_at').defaultNow(),
  },
  (table) => {
    return {
      titleIdx: index('cr_learning_sites_title_idx').on(table.title),
      publishedAtIdx: index('cr_learning_sites_published_at_idx').on(
        table.publishedAt,
      ),
    };
  },
);

export const chiangRaiStaffGroupEnum = pgEnum('cr_staff_group', [
  'ADVISOR', // ที่ปรึกษาโครงการ
  'EXECUTIVE', // ฝ่ายบริหารโครงการ
  'COMMITTEE', // คณะกรรมการโครงการ
]);

export const chiangRaiStaff = pgTable('chiang_rai_staff', {
  id: uuid('id').primaryKey().defaultRandom(),
  staffGroup: chiangRaiStaffGroupEnum('staff_group').notNull(),
  title: varchar('title', { length: 50 }), // คำนำหน้า e.g. นาย, นาง
  firstName: varchar('first_name', { length: 255 }).notNull(),
  lastName: varchar('last_name', { length: 255 }).notNull(),
  position: varchar('position', { length: 255 }), // ตำแหน่งในศูนย์ฯ e.g. ผู้อำนวยการ, ประธานกรรมการ
  academicTitle: varchar('academic_title', { length: 100 }), // ตำแหน่งทางวิชาการ e.g. ผศ., รศ.
  email: varchar('email', { length: 255 }),
  imageUrl: varchar('image_url', { length: 500 }),
  bio: text('bio'),
  facultyStaffId: uuid('faculty_staff_id'), // อ้างอิงบุคลากรคณะ (nullable)
  sortOrder: integer('sort_order').default(0),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const chiangRaiActivityTypeEnum = pgEnum('cr_activity_type', [
  'NEWS', // ข่าวสาร
  'EVENT', // กิจกรรม
  'ANNOUNCEMENT', // ประกาศ
]);

export const chiangRaiActivities = pgTable(
  'chiang_rai_activities',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    title: varchar('title', { length: 500 }).notNull(),
    slug: varchar('slug', { length: 255 }).notNull().unique(),
    type: chiangRaiActivityTypeEnum('type').notNull().default('NEWS'),
    description: text('description'),
    content: text('content'),
    thumbnailUrl: varchar('thumbnail_url', { length: 500 }),
    mediaUrls: text('media_urls').array(),

    location: varchar('location', { length: 500 }),
    eventDate: timestamp('event_date'),
    eventEndDate: timestamp('event_end_date'),

    author: varchar('author', { length: 255 }),
    tags: text('tags').array(),
    isPublished: boolean('is_published').default(true),
    isFeatured: boolean('is_featured').default(false),
    publishedAt: timestamp('published_at').defaultNow(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
  },
  (table) => {
    return {
      titleIdx: index('cr_activities_title_idx').on(table.title),
      typeIdx: index('cr_activities_type_idx').on(table.type),
      publishedAtIdx: index('cr_activities_published_at_idx').on(
        table.publishedAt,
      ),
    };
  },
);

export const chiangRaiConfig = pgTable('chiang_rai_config', {
  id: integer('id').primaryKey().default(1),
  heroBgUrl: varchar('hero_bg_url', { length: 500 }),
  heroTitle: varchar('hero_title', { length: 255 }).default(
    'ศูนย์เชียงรายศึกษา',
  ),
  heroSubtitle: varchar('hero_subtitle', { length: 500 }).default(
    'แหล่งรวบรวม อนุรักษ์ และต่อยอดองค์ความรู้อัตลักษณ์เชียงราย เพื่อการพัฒนาท้องถิ่นอย่างยั่งยืน ผ่าน 5 มิติทางวัฒนธรรม',
  ),
  digitalArchiveBgUrl: varchar('digital_archive_bg_url', { length: 500 }),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ------------------------------------------
// 7. Chiang Rai Learning Sites (แหล่งเรียนรู้ทางวัฒนธรรม)
// ------------------------------------------
// Blog-style academic articles by experts

export const chiangRaiMediaTypeEnum = pgEnum('cr_media_type', [
  'IMAGE',
  'VIDEO',
  'PDF',
  'AUDIO',
  'DOCUMENT',
]);

// ------------------------------------------
// 8. Academic Services (บริการวิชาการ)
// ------------------------------------------

export const academicServices = pgTable('academic_services', {
  id: uuid('id').primaryKey().defaultRandom(),
  departmentId: integer('department_id').references(() => departments.id), // สังกัดสาขาวิชา/หน่วยงาน
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  serviceType: varchar('service_type', { length: 50 }).notNull(), // SOCIAL_SERVICE, CONSULTING
  area: varchar('area', { length: 255 }),
  status: varchar('status', { length: 50 }), // ONGOING, COMPLETED, RECRUITING
  coverImageUrl: text('cover_image_url'),
  galleryImages: text('gallery_images').array(),
  isPublished: boolean('is_published').default(false),
  publishedAt: timestamp('published_at'),
  budget: numeric('budget', { precision: 12, scale: 2 }),
  isBudgetPublic: boolean('is_budget_public').default(false).notNull(),
  fundingSource: varchar('funding_source', { length: 255 }),
  sdgIds: integer('sdg_ids').array(),
  documentUrl: text('document_url'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const academicServiceMembers = pgTable('academic_service_members', {
  id: uuid('id').primaryKey().defaultRandom(),
  academicServiceId: uuid('academic_service_id')
    .notNull()
    .references(() => academicServices.id, { onDelete: 'cascade' }),
  staffId: uuid('staff_id')
    .notNull()
    .references(() => staffProfiles.id, { onDelete: 'cascade' }),
  role: varchar('role', { length: 50 }).default('MEMBER'), // LEADER, MEMBER
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// ------------------------------------------
// 9. Authenticaton & Token Management
// ------------------------------------------

export const refreshTokens = pgTable('refresh_tokens', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  token: varchar('token', { length: 255 }).notNull().unique(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const tokenBlacklist = pgTable('token_blacklist', {
  id: uuid('id').primaryKey().defaultRandom(),
  token: varchar('token', { length: 1000 }).notNull().unique(),
  revokedAt: timestamp('revoked_at').defaultNow().notNull(),
  expiresAt: timestamp('expires_at').notNull(),
});

// ------------------------------------------
// 10. Procurement & Supplies (จัดซื้อจัดจ้าง)
// ------------------------------------------

export const procurementTypeEnum = pgEnum('procurement_type', [
  'PRICE_CHECK', // ตรวจสอบราคา / สอบราคา
  'SPECIFIC_METHOD', // เฉพาะเจาะจง
  'E_BIDDING', // ประกวดราคาอิเล็กทรอนิกส์ (e-bidding)
  'E_MARKET', // ตลาดอิเล็กทรอนิกส์ (e-market)
]);

export const procurementCategoryEnum = pgEnum('procurement_category', [
  'GOODS', // ซื้อ/พัสดุ
  'EQUIPMENT', // ครุภัณฑ์
  'CONSTRUCTION', // จ้างก่อสร้าง
  'SERVICE', // จ้างบริการ/จ้างเหมา
]);

export const procurementStatusEnum = pgEnum('procurement_status', [
  'PLANNING', // จัดทำแผน/ร่าง TOR
  'IN_PROGRESS', // อยู่ระหว่างดำเนินการ/ประกาศ
  'COMPLETED', // สิ้นสุด/ส่งมอบเรียบร้อย
  'CANCELLED', // ยกเลิก
]);

export const procurementDocTypeEnum = pgEnum('procurement_doc_type', [
  'TOR', // ขอบเขตงาน / TOR
  'ANNOUNCEMENT', // ประกาศจัดซื้อจัดจ้าง
  'RESULT', // ประกาศผลผู้ชนะ / ผู้ได้รับการคัดเลือก
  'CONTRACT', // สัญญา / สรุปสาระสำคัญของสัญญา
  'RECEIPT', // การตรวจรับพัสดุ / ใบเสร็จ
  'OTHER', // เอกสารอื่นๆ
]);

export const procurementRecords = pgTable(
  'procurement_records',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    departmentId: integer('department_id').references(() => departments.id), // สังกัดสาขาวิชา/หน่วยงาน (optional)
    fiscalYear: integer('fiscal_year').notNull(), // ปีงบประมาณ เช่น 2568
    title: varchar('title', { length: 500 }).notNull(), // ชื่อโครงการ/รายการ
    procurementType: procurementTypeEnum('procurement_type').notNull(),
    category: procurementCategoryEnum('category').notNull(),
    budget: numeric('budget', { precision: 12, scale: 2 }).notNull(), // วงเงินงบประมาณ (บาท)
    contractAmount: numeric('contract_amount', { precision: 12, scale: 2 }), // วงเงินตามสัญญา / ราคากลาง
    vendorName: varchar('vendor_name', { length: 255 }), // ผู้ชนะการเสนอราคา / คู่สัญญา
    approvedAt: timestamp('approved_at'), // วันที่อนุมัติ / ประกาศ
    completedAt: timestamp('completed_at'), // วันที่สิ้นสุดสัญญา
    status: procurementStatusEnum('status').default('PLANNING').notNull(),
    publicationStatus: publicationStatusEnum('publication_status')
      .default('DRAFT')
      .notNull(), // DRAFT -> PENDING_REVIEW -> APPROVED / REJECTED -> PUBLISHED
    isPublished: boolean('is_published').default(false).notNull(),
    createdBy: uuid('created_by').references(() => users.id),
    reviewerId: uuid('reviewer_id').references(() => users.id), // ผู้ตรวจสอบ/อนุมัติ
    reviewedAt: timestamp('reviewed_at'),
    rejectReason: text('reject_reason'), // เหตุผลกรณีส่งกลับแก้ไข
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => {
    return {
      fiscalYearIdx: index('procurement_records_fiscal_year_idx').on(
        table.fiscalYear,
      ),
      procurementTypeIdx: index('procurement_records_type_idx').on(
        table.procurementType,
      ),
      categoryIdx: index('procurement_records_category_idx').on(table.category),
      statusIdx: index('procurement_records_status_idx').on(table.status),
      isPublishedIdx: index('procurement_records_is_published_idx').on(
        table.isPublished,
      ),
    };
  },
);

export const procurementDocuments = pgTable(
  'procurement_documents',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    procurementId: uuid('procurement_id')
      .notNull()
      .references(() => procurementRecords.id, { onDelete: 'cascade' }),
    documentType: procurementDocTypeEnum('document_type')
      .default('OTHER')
      .notNull(),
    title: varchar('title', { length: 255 }).notNull(),
    fileUrl: varchar('file_url', { length: 500 }),
    externalUrl: varchar('external_url', { length: 500 }),
    originalName: varchar('original_name', { length: 255 }),
    mimeType: varchar('mime_type', { length: 100 }).default('application/pdf'),
    fileSize: integer('file_size'),
    sortOrder: integer('sort_order').default(0).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => {
    return {
      procurementIdx: index('procurement_docs_procurement_id_idx').on(
        table.procurementId,
      ),
      sortOrderIdx: index('procurement_docs_sort_order_idx').on(
        table.sortOrder,
      ),
    };
  },
);

export const academicServiceConfigs = pgTable('academic_service_configs', {
  id: serial('id').primaryKey(),
  contactEmail: varchar('contact_email', { length: 255 }).default(
    'social@crru.ac.th',
  ),
  contactPhone: varchar('contact_phone', { length: 100 }).default(
    '0-5377-6000 ต่อ 1600',
  ),
  officeHours: varchar('office_hours', { length: 255 }).default(
    'จันทร์ - ศุกร์ 08:30 - 16:30 น. (เว้นวันหยุดราชการ)',
  ),
  officeLocation: varchar('office_location', { length: 255 }).default(
    'สำนักงานคณบดี อาคาร 1 ชั้น 2 คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย',
  ),
  responseTime: varchar('response_time', { length: 100 }).default(
    'เจ้าหน้าที่จะติดต่อกลับภายใน 1-2 วันทำการ',
  ),
  pdfFormUrl: varchar('pdf_form_url', { length: 500 }).default(
    '/forms/academic-service-request.pdf',
  ),
  docxFormUrl: varchar('docx_form_url', { length: 500 }).default(
    '/forms/academic-service-request.docx',
  ),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ------------------------------------------
// 7. Security & Audit Logging (IAM Governance)
// ------------------------------------------

export const auditLogs = pgTable(
  'audit_logs',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id').references(() => users.id, {
      onDelete: 'set null',
    }),
    userEmail: varchar('user_email', { length: 255 }),
    userName: varchar('user_name', { length: 255 }),
    action: varchar('action', { length: 100 }).notNull(), // e.g. ROLE_CHANGE, USER_STATUS_TOGGLE, NEWS_APPROVE, PROGRAM_DELETE
    targetResource: varchar('target_resource', { length: 100 }).notNull(), // e.g. users, news, programs, procurement
    targetId: varchar('target_id', { length: 255 }),
    details: jsonb('details'), // Details of changes (old vs new or reason)
    ipAddress: varchar('ip_address', { length: 100 }),
    userAgent: text('user_agent'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => {
    return {
      userIdIdx: index('audit_logs_user_id_idx').on(table.userId),
      actionIdx: index('audit_logs_action_idx').on(table.action),
      targetResourceIdx: index('audit_logs_target_resource_idx').on(
        table.targetResource,
      ),
      createdAtIdx: index('audit_logs_created_at_idx').on(table.createdAt),
    };
  },
);

// ------------------------------------------
// 8. Dynamic System Modules & Permissions (Extensible RBAC)
// ------------------------------------------

export const systemModules = pgTable('system_modules', {
  id: serial('id').primaryKey(),
  key: varchar('key', { length: 50 }).notNull().unique(), // e.g. "news", "programs", "admissions", "media_library"
  nameTh: varchar('name_th', { length: 100 }).notNull(), // e.g. "ข่าวสารและประชาสัมพันธ์"
  description: text('description'),
  category: varchar('category', { length: 50 }).default('General'), // e.g. "Academic", "Public Relations", "Management"
  routePath: varchar('route_path', { length: 100 }), // e.g. "/admin/news"
  isWorkflowRequired: boolean('is_workflow_required').default(false).notNull(), // Has Draft -> Review -> Publish workflow
  isCore: boolean('is_core').default(false).notNull(), // Core system module (cannot be deleted)
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const rolePermissions = pgTable(
  'role_permissions',
  {
    id: serial('id').primaryKey(),
    role: userRoleEnum('role').notNull(), // 'ADMIN' | 'EDITOR' | 'STAFF' | 'GUEST'
    moduleKey: varchar('module_key', { length: 50 })
      .notNull()
      .references(() => systemModules.key, { onDelete: 'cascade' }),
    canCreate: boolean('can_create').default(false).notNull(),
    canRead: boolean('can_read').default(true).notNull(),
    canUpdate: boolean('can_update').default(false).notNull(),
    canDelete: boolean('can_delete').default(false).notNull(),
    canApprove: boolean('can_approve').default(false).notNull(), // Can approve/publish drafts
    scopeType: varchar('scope_type', { length: 20 })
      .default('GLOBAL')
      .notNull(), // 'GLOBAL' | 'DEPARTMENT' | 'OWN'
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => {
    return {
      roleModuleIdx: index('role_permissions_role_module_idx').on(
        table.role,
        table.moduleKey,
      ),
    };
  },
);

export const userPermissions = pgTable(
  'user_permissions',
  {
    id: serial('id').primaryKey(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    moduleKey: varchar('module_key', { length: 50 })
      .notNull()
      .references(() => systemModules.key, { onDelete: 'cascade' }),
    canCreate: boolean('can_create').default(false).notNull(),
    canRead: boolean('can_read').default(true).notNull(),
    canUpdate: boolean('can_update').default(false).notNull(),
    canDelete: boolean('can_delete').default(false).notNull(),
    canApprove: boolean('can_approve').default(false).notNull(),
    scopeType: varchar('scope_type', { length: 20 })
      .default('GLOBAL')
      .notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => {
    return {
      userModuleIdx: uniqueIndex('user_permissions_user_module_idx').on(
        table.userId,
        table.moduleKey,
      ),
    };
  },
);

export const mouPartnerTypeEnum = pgEnum('mou_partner_type', [
  'GOVERNMENT', // ภาครัฐและองค์กรปกครองส่วนท้องถิ่น
  'COMMUNITY', // ภาคประชาสังคมและชุมชน
  'ACADEMIC', // สถาบันการศึกษาและนานาชาติ
  'PRIVATE', // ภาคเอกชนและวิสาหกิจชุมชน
]);

export const mous = pgTable(
  'mous',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    title: varchar('title', { length: 500 }).notNull(), // ชื่อบันทึกข้อตกลง / โครงการความร่วมมือ
    partnerName: varchar('partner_name', { length: 255 }).notNull(), // ชื่อองค์กร/หน่วยงานพันธมิตร
    partnerType: mouPartnerTypeEnum('partner_type')
      .default('GOVERNMENT')
      .notNull(),
    partnerLogoUrl: text('partner_logo_url'), // โลโก้หรือภาพหน่วยงาน
    scope: text('scope'), // ขอบเขตความร่วมมือ / วัตถุประสงค์
    startDate: timestamp('start_date'), // วันที่เริ่มต้นลงนาม
    endDate: timestamp('end_date'), // วันที่สิ้นสุด (null = ต่อเนื่อง)
    isActive: boolean('is_active').default(true).notNull(), // สถานะสัญญายังมีผลบังคับใช้
    documentUrl: text('document_url'), // ลิงก์ไฟล์เอกสารหรือ MOU ฉบับเต็ม
    websiteUrl: text('website_url'), // เว็บไซต์หน่วยงานพันธมิตร
    isPublished: boolean('is_published').default(true).notNull(), // แสดงในหน้าสาธารณะ
    displayOrder: integer('display_order').default(0).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => {
    return {
      titleIdx: index('mous_title_idx').on(table.title),
      partnerTypeIdx: index('mous_partner_type_idx').on(table.partnerType),
      isPublishedIdx: index('mous_is_published_idx').on(table.isPublished),
    };
  },
);

// ------------------------------------------
// 9. Student E-Services & Faculty Documents
// ------------------------------------------

export const studentServiceCategoryEnum = pgEnum('student_service_category', [
  'ACADEMIC', // การเรียน ทะเบียน หลักสูตร
  'WELFARE', // สวัสดิการ กิจกรรม ทุน กยศ. หอพัก
  'LIBRARY', // ห้องสมุด แหล่งเรียนรู้ วิจัย
  'DIGITAL_IT', // ดิจิทัล บัญชีผู้ใช้ เครือข่าย
  'FACULTY', // บริการและเอกสารคณะสังคมศาสตร์
]);

export const studentServices = pgTable(
  'student_services',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),
    category: studentServiceCategoryEnum('category')
      .default('ACADEMIC')
      .notNull(),
    url: varchar('url', { length: 500 }).notNull(),
    icon: varchar('icon', { length: 50 }).default('globe').notNull(),
    badge: varchar('badge', { length: 100 }),
    isExternal: boolean('is_external').default(true).notNull(),
    displayOrder: integer('display_order').default(0).notNull(),
    isPublished: boolean('is_published').default(true).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => {
    return {
      categoryIdx: index('student_services_category_idx').on(table.category),
      isPublishedIdx: index('student_services_is_published_idx').on(
        table.isPublished,
      ),
      displayOrderIdx: index('student_services_display_order_idx').on(
        table.displayOrder,
      ),
    };
  },
);

export const studentDocuments = pgTable(
  'student_documents',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    title: varchar('title', { length: 255 }).notNull(),
    category: varchar('category', { length: 100 })
      .default('คำร้องทั่วไป')
      .notNull(),
    fileUrl: varchar('file_url', { length: 500 }).notNull(),
    fileType: varchar('file_type', { length: 20 }).default('PDF').notNull(),
    fileSize: varchar('file_size', { length: 50 }),
    displayOrder: integer('display_order').default(0).notNull(),
    isPublished: boolean('is_published').default(true).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => {
    return {
      categoryIdx: index('student_docs_category_idx').on(table.category),
      isPublishedIdx: index('student_docs_is_published_idx').on(
        table.isPublished,
      ),
      displayOrderIdx: index('student_docs_display_order_idx').on(
        table.displayOrder,
      ),
    };
  },
);
// ------------------------------------------
// 10. Staff E-Services & Staff Documents
// ------------------------------------------

export const staffServiceCategoryEnum = pgEnum('staff_service_category', [
  'HR_FINANCE', // บุคคล & สารบรรณ & เงินเดือน
  'ACADEMIC_TEACHING', // การสอน & ส่งเกรด
  'RESEARCH_QA', // วิจัย & ประกันคุณภาพ
  'FACILITY_REPAIR', // ยานพาหนะ & ห้อง & แจ้งซ่อม
  'DIGITAL_IT', // ไอที & คลาวด์องค์กร
]);

export const staffServices = pgTable(
  'staff_services',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),
    category: staffServiceCategoryEnum('category')
      .default('HR_FINANCE')
      .notNull(),
    url: varchar('url', { length: 500 }).notNull(),
    icon: varchar('icon', { length: 50 }).default('FileText').notNull(),
    badge: varchar('badge', { length: 100 }),
    isExternal: boolean('is_external').default(true).notNull(),
    displayOrder: integer('display_order').default(0).notNull(),
    isPublished: boolean('is_published').default(true).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => {
    return {
      categoryIdx: index('staff_services_category_idx').on(table.category),
      isPublishedIdx: index('staff_services_is_published_idx').on(
        table.isPublished,
      ),
      displayOrderIdx: index('staff_services_display_order_idx').on(
        table.displayOrder,
      ),
    };
  },
);

export const staffDocuments = pgTable(
  'staff_documents',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    title: varchar('title', { length: 255 }).notNull(),
    category: varchar('category', { length: 100 })
      .default('คำร้องทั่วไป')
      .notNull(),
    fileUrl: varchar('file_url', { length: 500 }).notNull(),
    fileType: varchar('file_type', { length: 20 }).default('PDF').notNull(),
    fileSize: varchar('file_size', { length: 50 }),
    displayOrder: integer('display_order').default(0).notNull(),
    isPublished: boolean('is_published').default(true).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => {
    return {
      categoryIdx: index('staff_docs_category_idx').on(table.category),
      isPublishedIdx: index('staff_docs_is_published_idx').on(
        table.isPublished,
      ),
      displayOrderIdx: index('staff_docs_display_order_idx').on(
        table.displayOrder,
      ),
    };
  },
);

// ------------------------------------------
// 12. Site Settings & Centralized CMS (Home & About)
// ------------------------------------------

export interface CoreValueItem {
  title: string;
  desc: string;
  icon?: string;
}

export interface MissionItem {
  id: number;
  title: string;
  desc: string;
  icon?: string;
}

export interface DeputyDeanItem {
  title: string;
  sub?: string;
  desc: string;
  accent?: string;
  tag?: string;
}

export interface DeanOfficeUnitItem {
  name: string;
  en?: string;
  desc: string;
}

export interface StrategicPlanItem {
  id: string;
  number: string;
  badge: string;
  name: string;
  desc: string;
  icon?: string;
  summary: string;
  color?: string;
  borderHover?: string;
  accentBg?: string;
  objectives?: string[];
  kpis?: string[];
}

export interface StudentClubLeaderItem {
  id: string;
  name: string;
  position: string;
  department?: string;
  duty: string;
  photoUrl?: string | null;
  tier?: 1 | 2 | 3 | 4;
  order?: number;
}

export interface StudentClubData {
  academicYear: string;
  clubNameTh: string;
  clubNameEn?: string;
  slogan?: string;
  vision?: string;
  mission?: string;
  heroImageUrl?: string | null;
  appointmentDocTitle?: string;
  appointmentDocUrl?: string | null;
  workPlanDocTitle?: string;
  workPlanDocUrl?: string | null;
  officeLocation?: string;
  contactEmail?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  lineUrl?: string;
  leaders: StudentClubLeaderItem[];
}

export interface StructureSectionItem {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  tag?: string;
  accent?: string;
}

export interface StructureSection {
  id: string;
  title: string;
  titleEn?: string;
  description?: string;
  displayLayout?: 'cards' | 'list';
  items: StructureSectionItem[];
}

export const siteSettings = pgTable('site_settings', {
  id: integer('id').primaryKey().default(1),
  // Homepage Announcement
  announcementText: varchar('announcement_text', { length: 500 }).default(
    'เปิดรับสมัครนักศึกษาใหม่ TCAS 2569 รอบ Portfolio',
  ),
  announcementLink: varchar('announcement_link', { length: 500 }).default(
    '/admissions',
  ),
  isAnnouncementActive: boolean('is_announcement_active')
    .default(true)
    .notNull(),

  // Programs count override
  manualProgramsCount: integer('manual_programs_count'),

  // Faculty About Info
  aboutImageUrl: varchar('about_image_url', { length: 500 }),
  historyFoundedYear: varchar('history_founded_year', { length: 50 }).default(
    '2546',
  ),
  historyContentTh: text('history_content_th'),
  philosophyTh: text('philosophy_th'),
  visionTh: text('vision_th'),
  identityTh: text('identity_th'),
  uniquenessTh: text('uniqueness_th'),
  coreValues: jsonb('core_values').$type<CoreValueItem[]>(),
  missions: jsonb('missions').$type<MissionItem[]>(),

  // Structure & Strategy
  structureDeputies: jsonb('structure_deputies').$type<DeputyDeanItem[]>(),
  structureOfficeUnits: jsonb('structure_office_units').$type<
    DeanOfficeUnitItem[]
  >(),
  structureSections: jsonb('structure_sections').$type<StructureSection[]>(),
  strategicPlans: jsonb('strategic_plans').$type<StrategicPlanItem[]>(),
  studentClubData: jsonb('student_club_data').$type<StudentClubData>(),

  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ==========================================
// Journal Editorial Board Schema (วารสารสังคมศาสตร์วิชาการ)
// รองรับระบบ CRUD กองบรรณาธิการในอนาคต
// ==========================================
export const journalEditorialRoleGroupEnum = pgEnum('journal_editorial_role_group', [
  'ADVISOR',          // ที่ปรึกษาวารสาร
  'EDITOR_IN_CHIEF',  // บรรณาธิการบริหาร
  'ASSOCIATE_EDITOR', // ผู้ช่วยบรรณาธิการ
  'JOURNAL_MANAGER',  // ผู้จัดการวารสาร
  'EDITORIAL_BOARD',  // กองบรรณาธิการผู้ทรงคุณวุฒิ
]);

export const journalEditorialBoard = pgTable('journal_editorial_board', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  roleTitle: varchar('role_title', { length: 255 }).notNull(), // e.g. 'บรรณาธิการ', 'ที่ปรึกษาวารสาร'
  roleGroup: journalEditorialRoleGroupEnum('role_group').notNull().default('EDITORIAL_BOARD'),
  academicTitle: varchar('academic_title', { length: 100 }), // e.g. 'ผศ.ดร.', 'ศ.เกียรติคุณ ดร.'
  position: varchar('position', { length: 255 }), // e.g. 'คณบดีสำนักวิชาสังคมศาสตร์'
  institution: varchar('institution', { length: 255 }).notNull(), // e.g. 'มหาวิทยาลัยราชภัฏเชียงราย'
  expertise: text('expertise'), // e.g. 'สังคมวิทยา, ประวัติศาสตร์'
  email: varchar('email', { length: 255 }),
  displayOrder: integer('display_order').default(0).notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export type JournalEditorialBoardMember = typeof journalEditorialBoard.$inferSelect;
export type NewJournalEditorialBoardMember = typeof journalEditorialBoard.$inferInsert;

// ==========================================
// 11. Awards & Honors (ผลงานดีเด่น บุคลากรดีเด่น นักศึกษาดีเด่น)
// ==========================================

export const awardCategoryEnum = pgEnum('award_category', [
  'WORK', // ผลงานดีเด่น
  'STAFF', // บุคลากรดีเด่น
  'STUDENT', // นักศึกษาดีเด่น
]);

export const awardLevelEnum = pgEnum('award_level', [
  'INTERNATIONAL', // ระดับนานาชาติ
  'NATIONAL', // ระดับชาติ
  'REGIONAL', // ระดับภูมิภาค
  'UNIVERSITY', // ระดับมหาวิทยาลัย
  'FACULTY', // ระดับคณะ / อื่นๆ
]);

export const awardRecipientTypeEnum = pgEnum('award_recipient_type', [
  'RECIPIENT', // ผู้ได้รับรางวัล / เจ้าของผลงาน / สมาชิกทีม
  'ADVISOR', // อาจารย์ที่ปรึกษา / อาจารย์ผู้คุมทีม
]);

export const awards = pgTable(
  'awards',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    title: varchar('title', { length: 500 }).notNull(),
    category: awardCategoryEnum('category').notNull(),
    awardYear: integer('award_year').notNull(),
    awardLevel: awardLevelEnum('award_level').default('NATIONAL').notNull(),
    issuingOrganization: varchar('issuing_organization', { length: 255 }),
    awardDate: timestamp('award_date'),
    departmentId: integer('department_id').references(() => departments.id, {
      onDelete: 'set null',
    }),
    description: text('description'),
    coverImage: text('cover_image'),
    galleryImages: jsonb('gallery_images').$type<string[]>().default([]),
    attachmentUrl: text('attachment_url'),
    externalUrl: text('external_url'),
    isFeatured: boolean('is_featured').default(false).notNull(),
    isPublished: boolean('is_published').default(true).notNull(),
    displayOrder: integer('display_order').default(0).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => ({
    categoryIdx: index('awards_category_idx').on(table.category),
    yearIdx: index('awards_year_idx').on(table.awardYear),
    levelIdx: index('awards_level_idx').on(table.awardLevel),
    publishedIdx: index('awards_is_published_idx').on(table.isPublished),
    featuredIdx: index('awards_is_featured_idx').on(table.isFeatured),
  }),
);

export const awardRecipients = pgTable(
  'award_recipients',
  {
    id: serial('id').primaryKey(),
    awardId: uuid('award_id')
      .notNull()
      .references(() => awards.id, { onDelete: 'cascade' }),
    recipientType: awardRecipientTypeEnum('recipient_type')
      .default('RECIPIENT')
      .notNull(),
    staffId: uuid('staff_id').references(() => staffProfiles.id, {
      onDelete: 'set null',
    }),
    recipientName: varchar('recipient_name', { length: 255 }),
    role: varchar('role', { length: 150 }),
    sortOrder: integer('sort_order').default(0).notNull(),
  },
  (table) => ({
    awardIdx: index('award_recipients_award_id_idx').on(table.awardId),
    staffIdx: index('award_recipients_staff_id_idx').on(table.staffId),
  }),
);

export type AwardRecord = typeof awards.$inferSelect;
export type NewAwardRecord = typeof awards.$inferInsert;
export type AwardRecipientRecord = typeof awardRecipients.$inferSelect;
export type NewAwardRecipientRecord = typeof awardRecipients.$inferInsert;

