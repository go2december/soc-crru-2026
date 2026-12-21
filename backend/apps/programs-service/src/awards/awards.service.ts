import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  and,
  asc,
  desc,
  eq,
  ilike,
  inArray,
  or,
  SQL,
  sql,
} from 'drizzle-orm';
import {
  awardRecipients,
  awards,
  DatabaseService,
  departments,
  staffProfiles,
} from 'db/database';
import { UploadService } from 'upload/upload';
import { AwardRecipientDto, CreateAwardDto } from './dto/create-award.dto';
import { UpdateAwardDto } from './dto/update-award.dto';

export interface AwardRecipientView {
  id: number;
  awardId: string;
  recipientType: 'RECIPIENT' | 'ADVISOR';
  staffId: string | null;
  recipientName: string;
  role: string | null;
  sortOrder: number;
  staffImageUrl: string | null;
  staffDepartmentId: number | null;
}

export interface AwardQueryFilters {
  category?: string;
  year?: number;
  level?: string;
  departmentId?: number;
  search?: string;
  featured?: boolean;
  limit?: number;
  page?: number;
}

@Injectable()
export class AwardsService {
  constructor(
    private readonly drizzle: DatabaseService,
    private readonly uploadService: UploadService,
  ) {}

  private normalizeRecipients(recipients?: AwardRecipientDto[]) {
    if (!recipients || recipients.length === 0) return [];
    return recipients
      .map((item, idx) => ({
        recipientType: item.recipientType ?? ('RECIPIENT' as const),
        staffId: item.staffId || null,
        recipientName: item.recipientName?.trim() || null,
        role: item.role?.trim() || null,
        sortOrder: item.sortOrder ?? idx,
      }))
      .filter((item) => item.staffId || item.recipientName);
  }

  private async hydrateAwards(awardRows: Array<typeof awards.$inferSelect>) {
    if (awardRows.length === 0) return [];

    const awardIds = awardRows.map((a) => a.id);
    const deptIds = Array.from(
      new Set(
        awardRows
          .map((a) => a.departmentId)
          .filter((id): id is number => id !== null),
      ),
    );

    const [deptRows, recipientRows] = await Promise.all([
      deptIds.length > 0
        ? this.drizzle.db
            .select({
              id: departments.id,
              nameTh: departments.nameTh,
              nameEn: departments.nameEn,
            })
            .from(departments)
            .where(inArray(departments.id, deptIds))
        : Promise.resolve([]),
      this.drizzle.db
        .select({
          id: awardRecipients.id,
          awardId: awardRecipients.awardId,
          recipientType: awardRecipients.recipientType,
          staffId: awardRecipients.staffId,
          recipientName: awardRecipients.recipientName,
          role: awardRecipients.role,
          sortOrder: awardRecipients.sortOrder,
          prefixTh: staffProfiles.prefixTh,
          firstNameTh: staffProfiles.firstNameTh,
          lastNameTh: staffProfiles.lastNameTh,
          staffImageUrl: staffProfiles.imageUrl,
          staffDepartmentId: staffProfiles.departmentId,
        })
        .from(awardRecipients)
        .leftJoin(staffProfiles, eq(awardRecipients.staffId, staffProfiles.id))
        .where(inArray(awardRecipients.awardId, awardIds))
        .orderBy(asc(awardRecipients.sortOrder), asc(awardRecipients.id)),
    ]);

    const deptMap = new Map<number, (typeof deptRows)[number]>(
      deptRows.map((d) => [d.id, d] as const),
    );
    const recipientMap = new Map<string, AwardRecipientView[]>();

    for (const row of recipientRows) {
      const staffFullName = row.firstNameTh
        ? `${row.prefixTh ? `${row.prefixTh} ` : ''}${row.firstNameTh} ${row.lastNameTh || ''}`.trim()
        : '';
      const displayName = row.recipientName || staffFullName || 'ไม่ระบุชื่อ';

      const list = recipientMap.get(row.awardId) || [];
      list.push({
        id: row.id,
        awardId: row.awardId,
        recipientType: row.recipientType,
        staffId: row.staffId,
        recipientName: displayName,
        role: row.role,
        sortOrder: row.sortOrder,
        staffImageUrl: row.staffImageUrl || null,
        staffDepartmentId: row.staffDepartmentId || null,
      });
      recipientMap.set(row.awardId, list);
    }

    return awardRows.map((award) => ({
      ...award,
      galleryImages: award.galleryImages ?? [],
      department: award.departmentId
        ? deptMap.get(award.departmentId) || null
        : null,
      recipients: recipientMap.get(award.id) || [],
    }));
  }

  private async findMatchingAwardIdsBySearch(search: string): Promise<string[]> {
    const pattern = `%${search.trim()}%`;
    const matchedRecipients = await this.drizzle.db
      .select({ awardId: awardRecipients.awardId })
      .from(awardRecipients)
      .leftJoin(staffProfiles, eq(awardRecipients.staffId, staffProfiles.id))
      .where(
        or(
          ilike(awardRecipients.recipientName, pattern),
          ilike(staffProfiles.firstNameTh, pattern),
          ilike(staffProfiles.lastNameTh, pattern),
        ),
      );
    return Array.from(new Set(matchedRecipients.map((r) => r.awardId)));
  }

  async findAllPublic(filters: AwardQueryFilters) {
    const conditions: SQL[] = [eq(awards.isPublished, true)];

    if (
      filters.category &&
      ['WORK', 'STAFF', 'STUDENT'].includes(filters.category)
    ) {
      conditions.push(
        eq(awards.category, filters.category as 'WORK' | 'STAFF' | 'STUDENT'),
      );
    }
    if (filters.year) {
      conditions.push(eq(awards.awardYear, filters.year));
    }
    if (
      filters.level &&
      ['INTERNATIONAL', 'NATIONAL', 'REGIONAL', 'UNIVERSITY', 'FACULTY'].includes(
        filters.level,
      )
    ) {
      conditions.push(
        eq(
          awards.awardLevel,
          filters.level as
            | 'INTERNATIONAL'
            | 'NATIONAL'
            | 'REGIONAL'
            | 'UNIVERSITY'
            | 'FACULTY',
        ),
      );
    }
    if (filters.departmentId) {
      conditions.push(eq(awards.departmentId, filters.departmentId));
    }
    if (filters.featured) {
      conditions.push(eq(awards.isFeatured, true));
    }
    if (filters.search?.trim()) {
      const pattern = `%${filters.search.trim()}%`;
      const recipientAwardIds = await this.findMatchingAwardIdsBySearch(
        filters.search,
      );
      const searchCond =
        recipientAwardIds.length > 0
          ? or(
              ilike(awards.title, pattern),
              ilike(awards.issuingOrganization, pattern),
              ilike(awards.description, pattern),
              inArray(awards.id, recipientAwardIds),
            )
          : or(
              ilike(awards.title, pattern),
              ilike(awards.issuingOrganization, pattern),
              ilike(awards.description, pattern),
            );
      if (searchCond) conditions.push(searchCond);
    }

    const whereClause = and(...conditions);
    const limit = Math.min(Math.max(filters.limit || 24, 1), 100);
    const page = Math.max(filters.page || 1, 1);
    const offset = (page - 1) * limit;

    const [rows, countResult, yearRows] = await Promise.all([
      this.drizzle.db
        .select()
        .from(awards)
        .where(whereClause)
        .orderBy(
          desc(awards.isFeatured),
          desc(awards.awardYear),
          asc(awards.displayOrder),
          desc(awards.awardDate),
          desc(awards.createdAt),
        )
        .limit(limit)
        .offset(offset),
      this.drizzle.db
        .select({ count: sql<number>`count(*)::int` })
        .from(awards)
        .where(whereClause),
      this.drizzle.db
        .selectDistinct({ awardYear: awards.awardYear })
        .from(awards)
        .where(eq(awards.isPublished, true))
        .orderBy(desc(awards.awardYear)),
    ]);

    const items = await this.hydrateAwards(rows);
    const total = countResult[0]?.count ?? 0;

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
      availableYears: yearRows.map((y) => y.awardYear),
    };
  }

  async findByStaffId(staffId: string) {
    const linked = await this.drizzle.db
      .select({
        awardId: awardRecipients.awardId,
        recipientType: awardRecipients.recipientType,
        role: awardRecipients.role,
      })
      .from(awardRecipients)
      .where(eq(awardRecipients.staffId, staffId));

    if (linked.length === 0) return [];

    const awardIds = Array.from(new Set(linked.map((l) => l.awardId)));
    const rows = await this.drizzle.db
      .select()
      .from(awards)
      .where(and(inArray(awards.id, awardIds), eq(awards.isPublished, true)))
      .orderBy(desc(awards.awardYear), desc(awards.awardDate));

    const hydrated = await this.hydrateAwards(rows);
    return hydrated.map((award) => {
      const staffEntries = linked.filter((l) => l.awardId === award.id);
      return {
        ...award,
        staffEntries,
      };
    });
  }

  async findOnePublic(id: string) {
    const [row] = await this.drizzle.db
      .select()
      .from(awards)
      .where(and(eq(awards.id, id), eq(awards.isPublished, true)))
      .limit(1);

    if (!row) {
      throw new NotFoundException('ไม่พบข้อมูลรางวัลหรือผลงานดีเด่นที่ต้องการ');
    }

    const [hydrated] = await this.hydrateAwards([row]);
    return hydrated;
  }

  async findAllAdmin(filters: AwardQueryFilters) {
    const conditions: SQL[] = [];
    if (
      filters.category &&
      ['WORK', 'STAFF', 'STUDENT'].includes(filters.category)
    ) {
      conditions.push(
        eq(awards.category, filters.category as 'WORK' | 'STAFF' | 'STUDENT'),
      );
    }
    if (filters.year) {
      conditions.push(eq(awards.awardYear, filters.year));
    }
    if (filters.search?.trim()) {
      const pattern = `%${filters.search.trim()}%`;
      const recipientAwardIds = await this.findMatchingAwardIdsBySearch(
        filters.search,
      );
      const searchCond =
        recipientAwardIds.length > 0
          ? or(
              ilike(awards.title, pattern),
              ilike(awards.issuingOrganization, pattern),
              inArray(awards.id, recipientAwardIds),
            )
          : or(
              ilike(awards.title, pattern),
              ilike(awards.issuingOrganization, pattern),
            );
      if (searchCond) conditions.push(searchCond);
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
    const rows = await this.drizzle.db
      .select()
      .from(awards)
      .where(whereClause)
      .orderBy(
        desc(awards.awardYear),
        asc(awards.displayOrder),
        desc(awards.createdAt),
      );

    return this.hydrateAwards(rows);
  }

  async findOneAdmin(id: string) {
    const [row] = await this.drizzle.db
      .select()
      .from(awards)
      .where(eq(awards.id, id))
      .limit(1);

    if (!row) {
      throw new NotFoundException('ไม่พบข้อมูลรางวัล');
    }

    const [hydrated] = await this.hydrateAwards([row]);
    return hydrated;
  }

  async create(dto: CreateAwardDto) {
    const normalizedRecipients = this.normalizeRecipients(dto.recipients);
    if (
      normalizedRecipients.filter((r) => r.recipientType === 'RECIPIENT')
        .length === 0
    ) {
      throw new BadRequestException(
        'กรุณาระบุผู้ได้รับรางวัลหรือเจ้าของผลงานอย่างน้อย 1 รายการ',
      );
    }

    const createdId = await this.drizzle.db.transaction(async (tx) => {
      const [inserted] = await tx
        .insert(awards)
        .values({
          title: dto.title.trim(),
          category: dto.category,
          awardYear: dto.awardYear,
          awardLevel: dto.awardLevel ?? 'NATIONAL',
          issuingOrganization: dto.issuingOrganization?.trim() || null,
          awardDate: dto.awardDate ? new Date(dto.awardDate) : null,
          departmentId: dto.departmentId ?? null,
          description: dto.description?.trim() || null,
          coverImage: dto.coverImage || null,
          galleryImages: dto.galleryImages ?? [],
          attachmentUrl: dto.attachmentUrl || null,
          externalUrl: dto.externalUrl?.trim() || null,
          isFeatured: dto.isFeatured ?? false,
          isPublished: dto.isPublished ?? true,
          displayOrder: dto.displayOrder ?? 0,
        })
        .returning({ id: awards.id });

      await tx.insert(awardRecipients).values(
        normalizedRecipients.map((r) => ({
          awardId: inserted.id,
          recipientType: r.recipientType,
          staffId: r.staffId,
          recipientName: r.recipientName,
          role: r.role,
          sortOrder: r.sortOrder,
        })),
      );

      return inserted.id;
    });

    return this.findOneAdmin(createdId);
  }

  async update(id: string, dto: UpdateAwardDto) {
    const existing = await this.findOneAdmin(id);

    const normalizedRecipients =
      dto.recipients !== undefined
        ? this.normalizeRecipients(dto.recipients)
        : undefined;

    if (
      normalizedRecipients !== undefined &&
      normalizedRecipients.filter((r) => r.recipientType === 'RECIPIENT')
        .length === 0
    ) {
      throw new BadRequestException(
        'กรุณาระบุผู้ได้รับรางวัลหรือเจ้าของผลงานอย่างน้อย 1 รายการ',
      );
    }

    await this.drizzle.db.transaction(async (tx) => {
      await tx
        .update(awards)
        .set({
          ...(dto.title !== undefined && { title: dto.title.trim() }),
          ...(dto.category !== undefined && { category: dto.category }),
          ...(dto.awardYear !== undefined && { awardYear: dto.awardYear }),
          ...(dto.awardLevel !== undefined && { awardLevel: dto.awardLevel }),
          ...(dto.issuingOrganization !== undefined && {
            issuingOrganization: dto.issuingOrganization?.trim() || null,
          }),
          ...(dto.awardDate !== undefined && {
            awardDate: dto.awardDate ? new Date(dto.awardDate) : null,
          }),
          ...(dto.departmentId !== undefined && {
            departmentId: dto.departmentId ?? null,
          }),
          ...(dto.description !== undefined && {
            description: dto.description?.trim() || null,
          }),
          ...(dto.coverImage !== undefined && {
            coverImage: dto.coverImage || null,
          }),
          ...(dto.galleryImages !== undefined && {
            galleryImages: dto.galleryImages,
          }),
          ...(dto.attachmentUrl !== undefined && {
            attachmentUrl: dto.attachmentUrl || null,
          }),
          ...(dto.externalUrl !== undefined && {
            externalUrl: dto.externalUrl?.trim() || null,
          }),
          ...(dto.isFeatured !== undefined && { isFeatured: dto.isFeatured }),
          ...(dto.isPublished !== undefined && {
            isPublished: dto.isPublished,
          }),
          ...(dto.displayOrder !== undefined && {
            displayOrder: dto.displayOrder,
          }),
          updatedAt: new Date(),
        })
        .where(eq(awards.id, id));

      if (normalizedRecipients !== undefined) {
        await tx
          .delete(awardRecipients)
          .where(eq(awardRecipients.awardId, id));

        await tx.insert(awardRecipients).values(
          normalizedRecipients.map((r) => ({
            awardId: id,
            recipientType: r.recipientType,
            staffId: r.staffId,
            recipientName: r.recipientName,
            role: r.role,
            sortOrder: r.sortOrder,
          })),
        );
      }
    });

    // Clean up replaced files after transaction commits
    await this.cleanupRemovedFiles(existing, dto);

    return this.findOneAdmin(id);
  }

  async remove(id: string) {
    const existing = await this.findOneAdmin(id);

    await this.drizzle.db.delete(awards).where(eq(awards.id, id));

    const urlsToDelete = [
      existing.coverImage,
      existing.attachmentUrl,
      ...(existing.galleryImages || []),
    ].filter((u): u is string => Boolean(u));

    await Promise.allSettled(
      urlsToDelete.map((url) => this.uploadService.deleteAwardFile(url)),
    );

    return { deleted: true, id };
  }

  private async cleanupRemovedFiles(
    existing: Awaited<ReturnType<AwardsService['findOneAdmin']>>,
    dto: UpdateAwardDto,
  ) {
    const urlsToDelete: string[] = [];

    if (
      dto.coverImage !== undefined &&
      existing.coverImage &&
      dto.coverImage !== existing.coverImage
    ) {
      urlsToDelete.push(existing.coverImage);
    }

    if (
      dto.attachmentUrl !== undefined &&
      existing.attachmentUrl &&
      dto.attachmentUrl !== existing.attachmentUrl
    ) {
      urlsToDelete.push(existing.attachmentUrl);
    }

    if (dto.galleryImages !== undefined && existing.galleryImages?.length) {
      const nextSet = new Set(dto.galleryImages);
      for (const oldImg of existing.galleryImages) {
        if (!nextSet.has(oldImg)) {
          urlsToDelete.push(oldImg);
        }
      }
    }

    if (urlsToDelete.length > 0) {
      await Promise.allSettled(
        urlsToDelete.map((url) => this.uploadService.deleteAwardFile(url)),
      );
    }
  }
}
