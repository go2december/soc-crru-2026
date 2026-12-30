import * as crypto from 'crypto';
import { JwtService } from '@nestjs/jwt';
import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  OnModuleInit,
} from '@nestjs/common';
import { DatabaseService, schema } from 'db/database';
import { eq, desc, lt, sql, and, inArray } from 'drizzle-orm';

interface GoogleUser {
  googleId: string;
  email: string;
  name: string;
  avatar: string;
}

@Injectable()
export class AuthService implements OnModuleInit {
  // Retention Policy: Default 365 Days (1 Year)
  private readonly RETENTION_DAYS = 365;

  constructor(
    private readonly databaseService: DatabaseService,
    private readonly jwtService: JwtService,
  ) {}

  onModuleInit() {
    // Run automated cleanup check on server start and every 24 hours
    this.scheduleAutomatedCleanup();
    void this.ensureCoreModulesAndPermissions().catch((err) => {
      console.warn('[AuthService] Core RBAC seed skipped:', err?.message);
    });
  }

  private async ensureCoreModulesAndPermissions() {
    await this.databaseService.db.execute(sql`
      CREATE TABLE IF NOT EXISTS "user_permissions" (
        "id" serial PRIMARY KEY NOT NULL,
        "user_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "module_key" varchar(50) NOT NULL REFERENCES "system_modules"("key") ON DELETE CASCADE,
        "can_create" boolean DEFAULT false NOT NULL,
        "can_read" boolean DEFAULT true NOT NULL,
        "can_update" boolean DEFAULT false NOT NULL,
        "can_delete" boolean DEFAULT false NOT NULL,
        "can_approve" boolean DEFAULT false NOT NULL,
        "scope_type" varchar(20) DEFAULT 'GLOBAL' NOT NULL,
        "updated_at" timestamp DEFAULT now() NOT NULL
      );
    `);
    await this.databaseService.db.execute(sql`
      CREATE UNIQUE INDEX IF NOT EXISTS "user_permissions_user_module_idx"
      ON "user_permissions" ("user_id", "module_key");
    `);

    type PermPreset = {
      canCreate: boolean;
      canRead: boolean;
      canUpdate: boolean;
      canDelete: boolean;
      canApprove: boolean;
      scopeType: string;
    };

    const allowAll: PermPreset = {
      canCreate: true,
      canRead: true,
      canUpdate: true,
      canDelete: true,
      canApprove: true,
      scopeType: 'GLOBAL',
    };
    const editorCrud: PermPreset = {
      canCreate: true,
      canRead: true,
      canUpdate: true,
      canDelete: true,
      canApprove: false,
      scopeType: 'GLOBAL',
    };
    const editorNoDelete: PermPreset = {
      canCreate: true,
      canRead: true,
      canUpdate: true,
      canDelete: false,
      canApprove: false,
      scopeType: 'GLOBAL',
    };
    const readOnly: PermPreset = {
      canCreate: false,
      canRead: true,
      canUpdate: false,
      canDelete: false,
      canApprove: false,
      scopeType: 'GLOBAL',
    };
    const staffDraft: PermPreset = {
      canCreate: true,
      canRead: true,
      canUpdate: true,
      canDelete: false,
      canApprove: false,
      scopeType: 'GLOBAL',
    };
    const denyAll: PermPreset = {
      canCreate: false,
      canRead: false,
      canUpdate: false,
      canDelete: false,
      canApprove: false,
      scopeType: 'GLOBAL',
    };

    const coreModules: Array<{
      key: string;
      nameTh: string;
      description: string;
      category: string;
      routePath: string;
      isWorkflowRequired: boolean;
      editor: PermPreset;
      staff: PermPreset;
    }> = [
      {
        key: 'dashboard',
        nameTh: 'แดชบอร์ดภาพรวม',
        description: 'หน้าสถิติภาพรวมผู้เข้าชม และกิจกรรมระบบ',
        category: 'System',
        routePath: '/admin/dashboard',
        isWorkflowRequired: false,
        editor: readOnly,
        staff: readOnly,
      },
      {
        key: 'users',
        nameTh: 'จัดการผู้ใช้และสิทธิ์ (RBAC)',
        description: 'ศูนย์ควบคุมผู้ใช้งาน สิทธิ์การเข้าถึง และประวัติความปลอดภัย',
        category: 'System',
        routePath: '/admin/users',
        isWorkflowRequired: false,
        editor: denyAll,
        staff: denyAll,
      },
      {
        key: 'site_settings',
        nameTh: 'ตั้งค่าหน้าเว็บ & ข้อมูลคณะ',
        description: 'จัดการข้อมูลติดต่อ ลิงก์ภายนอก และการตั้งค่าเว็บไซต์',
        category: 'System',
        routePath: '/admin/site-settings',
        isWorkflowRequired: false,
        editor: editorNoDelete,
        staff: denyAll,
      },
      {
        key: 'departments',
        nameTh: 'โครงสร้างและสาขาวิชา',
        description: 'จัดการข้อมูลสาขาวิชาและสังกัดของคณะสังคมศาสตร์',
        category: 'Organization',
        routePath: '/admin/departments',
        isWorkflowRequired: false,
        editor: readOnly,
        staff: readOnly,
      },
      {
        key: 'staff',
        nameTh: 'ข้อมูลบุคลากรและอาจารย์',
        description: 'จัดการโปรไฟล์อาจารย์ ตำแหน่ง และคำขอประวัติวิทยากร',
        category: 'Personnel',
        routePath: '/admin/staff',
        isWorkflowRequired: false,
        editor: allowAll,
        staff: readOnly,
      },
      {
        key: 'banners',
        nameTh: 'แบนเนอร์สไลด์หน้าแรก',
        description: 'จัดการภาพแบนเนอร์และลำดับการแสดงผลหน้าแรก',
        category: 'Content',
        routePath: '/admin/banners',
        isWorkflowRequired: false,
        editor: editorCrud,
        staff: denyAll,
      },
      {
        key: 'news',
        nameTh: 'ข่าวสารและประชาสัมพันธ์',
        description: 'ข่าวสาร กิจกรรม ประกาศ มีระบบตรวจรับรอง Draft',
        category: 'Public Relations',
        routePath: '/admin/news',
        isWorkflowRequired: true,
        editor: editorCrud,
        staff: staffDraft,
      },
      {
        key: 'procurement',
        nameTh: 'ประกาศจัดซื้อจัดจ้าง',
        description: 'เอกสารประกวดราคา จัดซื้อจัดจ้าง มีระบบส่งตรวจ Draft',
        category: 'Procurement',
        routePath: '/admin/procurement',
        isWorkflowRequired: true,
        editor: editorCrud,
        staff: staffDraft,
      },
      {
        key: 'research',
        nameTh: 'ฐานข้อมูลงานวิจัย',
        description: 'บันทึกโครงการวิจัย ทุนวิจัย และเอกสารแนบ',
        category: 'Academic',
        routePath: '/admin/research',
        isWorkflowRequired: false,
        editor: editorCrud,
        staff: staffDraft,
      },
      {
        key: 'academic_services',
        nameTh: 'บริการวิชาการ',
        description: 'จัดการโครงการบริการวิชาการและการตั้งค่าหน้าบริการวิชาการ',
        category: 'Academic',
        routePath: '/admin/academic-services',
        isWorkflowRequired: false,
        editor: editorCrud,
        staff: readOnly,
      },
      {
        key: 'mous',
        nameTh: 'เครือข่ายความร่วมมือและ MOU',
        description: 'จัดการบันทึกข้อตกลงความร่วมมือและภาคีเครือข่าย',
        category: 'Research',
        routePath: '/admin/mou',
        isWorkflowRequired: false,
        editor: editorCrud,
        staff: readOnly,
      },
      {
        key: 'journal',
        nameTh: 'วารสารและกองบรรณาธิการ',
        description: 'จัดการข้อมูลวารสารวิชาการและรายนามกองบรรณาธิการ',
        category: 'Research',
        routePath: '/admin/journal',
        isWorkflowRequired: false,
        editor: editorCrud,
        staff: readOnly,
      },
      {
        key: 'programs',
        nameTh: 'หลักสูตรการศึกษา',
        description: 'จัดการหลักสูตร ป.ตรี ป.โท ป.เอก และแขนงวิชา',
        category: 'Academic',
        routePath: '/admin/programs',
        isWorkflowRequired: false,
        editor: editorCrud,
        staff: {
          canCreate: false,
          canRead: true,
          canUpdate: true,
          canDelete: false,
          canApprove: false,
          scopeType: 'GLOBAL',
        },
      },
      {
        key: 'short_courses',
        nameTh: 'คอร์สระยะสั้น / Credit Bank',
        description: 'จัดการหลักสูตรสะสมหน่วยกิตและอบรมระยะสั้น',
        category: 'Academic',
        routePath: '/admin/short-courses',
        isWorkflowRequired: false,
        editor: editorCrud,
        staff: readOnly,
      },
      {
        key: 'student_services',
        nameTh: 'บริการนักศึกษา & เอกสาร',
        description: 'จัดการบริการและเอกสารสำหรับนักศึกษา',
        category: 'Services',
        routePath: '/admin/student-services',
        isWorkflowRequired: false,
        editor: editorCrud,
        staff: readOnly,
      },
      {
        key: 'staff_services',
        nameTh: 'บริการบุคลากร & เอกสาร',
        description: 'จัดการบริการและเอกสารสำหรับบุคลากร',
        category: 'Services',
        routePath: '/admin/staff-services',
        isWorkflowRequired: false,
        editor: editorCrud,
        staff: readOnly,
      },
      {
        key: 'admissions',
        nameTh: 'ระบบรับสมัครนักศึกษา',
        description: 'จัดการกำหนดการ เอกสาร และการตั้งค่าการรับสมัคร',
        category: 'Academic',
        routePath: '/admin/admissions',
        isWorkflowRequired: false,
        editor: denyAll,
        staff: denyAll,
      },
      {
        key: 'chiang_rai',
        nameTh: 'ศูนย์เชียงรายศึกษา',
        description: 'จัดการคลังข้อมูล บทความ กิจกรรม และแหล่งเรียนรู้เชียงรายศึกษา',
        category: 'Content',
        routePath: '/chiang-rai-studies/admin',
        isWorkflowRequired: false,
        editor: editorCrud,
        staff: readOnly,
      },
      {
        key: 'awards',
        nameTh: 'เชิดชูเกียรติและผลงานดีเด่น',
        description: 'จัดการข้อมูลผลงานดีเด่น บุคลากรดีเด่น และนักศึกษาดีเด่น',
        category: 'Content',
        routePath: '/admin/awards',
        isWorkflowRequired: false,
        editor: editorCrud,
        staff: editorCrud,
      },
    ];

    for (const mod of coreModules) {
      await this.databaseService.db
        .insert(schema.systemModules)
        .values({
          key: mod.key,
          nameTh: mod.nameTh,
          description: mod.description,
          category: mod.category,
          routePath: mod.routePath,
          isWorkflowRequired: mod.isWorkflowRequired,
          isCore: true,
        })
        .onConflictDoNothing({ target: schema.systemModules.key });

      const presets: Array<{
        role: 'ADMIN' | 'EDITOR' | 'STAFF' | 'GUEST';
        perm: PermPreset;
      }> = [
        { role: 'ADMIN', perm: allowAll },
        { role: 'EDITOR', perm: mod.editor },
        { role: 'STAFF', perm: mod.staff },
        { role: 'GUEST', perm: denyAll },
      ];

      for (const { role, perm } of presets) {
        const existing = await this.databaseService.db
          .select({ id: schema.rolePermissions.id })
          .from(schema.rolePermissions)
          .where(
            and(
              eq(schema.rolePermissions.role, role),
              eq(schema.rolePermissions.moduleKey, mod.key),
            ),
          )
          .limit(1);

        if (existing.length === 0) {
          await this.databaseService.db.insert(schema.rolePermissions).values({
            role,
            moduleKey: mod.key,
            ...perm,
          });
        }
      }
    }
  }

  private scheduleAutomatedCleanup() {
    // Run initial cleanup check asynchronously 10 seconds after boot
    setTimeout(() => {
      this.pruneOldAuditLogs(this.RETENTION_DAYS).catch((err) =>
        console.error('Failed to run initial audit prune:', err),
      );
    }, 10000);

    // Schedule periodic interval: every 24 hours (86,400,000 ms)
    setInterval(
      () => {
        this.pruneOldAuditLogs(this.RETENTION_DAYS).catch((err) =>
          console.error('Failed to run periodic audit prune:', err),
        );
      },
      24 * 60 * 60 * 1000,
    );
  }

  /**
   * Delete audit logs older than retention days (Default: 365 days / 1 Year)
   */
  async pruneOldAuditLogs(days: number = this.RETENTION_DAYS) {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    const deleted = await this.databaseService.db
      .delete(schema.auditLogs)
      .where(lt(schema.auditLogs.createdAt, cutoffDate))
      .returning({ id: schema.auditLogs.id });

    if (deleted.length > 0) {
      console.log(
        `[Audit Retention] Pruned ${deleted.length} logs older than ${days} days (before ${cutoffDate.toISOString()})`,
      );
    }

    return {
      success: true,
      deletedCount: deleted.length,
      retentionDays: days,
      cutoffDate: cutoffDate.toISOString(),
    };
  }

  /**
   * Get Audit Retention Policy statistics for Admin dashboard
   */
  async getAuditRetentionStats() {
    // Total count
    const totalCountRes = await this.databaseService.db
      .select({ count: sql<number>`count(*)` })
      .from(schema.auditLogs);
    const total = Number(totalCountRes[0]?.count || 0);

    // Oldest log date
    const oldestLog = await this.databaseService.db
      .select({ createdAt: schema.auditLogs.createdAt })
      .from(schema.auditLogs)
      .orderBy(schema.auditLogs.createdAt)
      .limit(1);

    return {
      retentionPolicyDays: this.RETENTION_DAYS,
      policyDescription:
        'เก็บบันทึกประวัติไว้ 365 วัน (1 ปี) ตามมาตรฐาน Cyber & IAM Audit',
      totalLogs: total,
      oldestLogDate: oldestLog[0]?.createdAt || null,
    };
  }

  // Helper method to record security and IAM actions into audit_logs
  async logAction(params: {
    userId?: string;
    userEmail?: string;
    userName?: string;
    action: string;
    targetResource: string;
    targetId?: string;
    details?: any;
    ipAddress?: string;
    userAgent?: string;
  }) {
    try {
      await this.databaseService.db.insert(schema.auditLogs).values({
        userId: params.userId,
        userEmail: params.userEmail,
        userName: params.userName,
        action: params.action,
        targetResource: params.targetResource,
        targetId: params.targetId,
        details: params.details,
        ipAddress: params.ipAddress,
        userAgent: params.userAgent,
      });
    } catch (err) {
      console.error('Failed to write audit log:', err);
    }
  }

  // Get recent audit logs (Admin only)
  async getAuditLogs(limit: number = 100) {
    return this.databaseService.db
      .select()
      .from(schema.auditLogs)
      .orderBy(desc(schema.auditLogs.createdAt))
      .limit(limit);
  }

  // ----------------------------------------------------
  // Dynamic Modules & Permission Matrix Management
  // ----------------------------------------------------

  /**
   * Get all registered system modules alongside their assigned role permissions
   */
  async getModulesWithPermissions() {
    const modules = await this.databaseService.db
      .select()
      .from(schema.systemModules)
      .orderBy(schema.systemModules.id);

    const permissions = await this.databaseService.db
      .select()
      .from(schema.rolePermissions);

    // Group permissions by module_key
    const result = modules.map((mod) => {
      const modPerms = permissions.filter((p) => p.moduleKey === mod.key);
      return {
        ...mod,
        permissions: {
          ADMIN: modPerms.find((p) => p.role === 'ADMIN') || null,
          EDITOR: modPerms.find((p) => p.role === 'EDITOR') || null,
          STAFF: modPerms.find((p) => p.role === 'STAFF') || null,
          GUEST: modPerms.find((p) => p.role === 'GUEST') || null,
        },
      };
    });

    return result;
  }

  /**
   * Register a new System Module dynamically
   */
  async createSystemModule(
    data: {
      key: string;
      nameTh: string;
      description?: string;
      category?: string;
      routePath?: string;
      isWorkflowRequired?: boolean;
    },
    adminUser?: any,
  ) {
    // Sanitize key (lowercase, alphanumeric + underscore)
    const sanitizedKey = data.key
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9_]/g, '_');

    // Check existing
    const existing = await this.databaseService.db
      .select()
      .from(schema.systemModules)
      .where(eq(schema.systemModules.key, sanitizedKey));

    if (existing.length > 0) {
      throw new BadRequestException(`โมดูลรหัส '${sanitizedKey}' มีอยู่ในระบบแล้ว`);
    }

    const inserted = await this.databaseService.db
      .insert(schema.systemModules)
      .values({
        key: sanitizedKey,
        nameTh: data.nameTh,
        description: data.description,
        category: data.category || 'Custom',
        routePath:
          data.routePath || `/admin/${sanitizedKey.replace(/_/g, '-')}`,
        isWorkflowRequired: !!data.isWorkflowRequired,
        isCore: false,
      })
      .returning();

    const newModule = inserted[0];

    // Seed default permissions for this new module
    // 1. ADMIN: Full permissions
    await this.databaseService.db.insert(schema.rolePermissions).values([
      {
        role: 'ADMIN',
        moduleKey: sanitizedKey,
        canCreate: true,
        canRead: true,
        canUpdate: true,
        canDelete: true,
        canApprove: true,
        scopeType: 'GLOBAL',
      },
      {
        role: 'EDITOR',
        moduleKey: sanitizedKey,
        canCreate: true,
        canRead: true,
        canUpdate: true,
        canDelete: false,
        canApprove: false,
        scopeType: 'DEPARTMENT',
      },
      {
        role: 'STAFF',
        moduleKey: sanitizedKey,
        canCreate: false,
        canRead: true,
        canUpdate: false,
        canDelete: false,
        canApprove: false,
        scopeType: 'GLOBAL',
      },
      {
        role: 'GUEST',
        moduleKey: sanitizedKey,
        canCreate: false,
        canRead: false,
        canUpdate: false,
        canDelete: false,
        canApprove: false,
        scopeType: 'GLOBAL',
      },
    ]);

    await this.logAction({
      userId: adminUser?.id,
      userEmail: adminUser?.email,
      userName: adminUser?.name,
      action: 'SYSTEM_MODULE_CREATED',
      targetResource: 'system_modules',
      targetId: sanitizedKey,
      details: { key: sanitizedKey, nameTh: data.nameTh },
    });

    return newModule;
  }

  /**
   * Update or batch-update role permissions for a module
   */
  async updateRolePermission(
    data: {
      role: 'ADMIN' | 'EDITOR' | 'STAFF' | 'GUEST';
      moduleKey: string;
      canCreate: boolean;
      canRead: boolean;
      canUpdate: boolean;
      canDelete: boolean;
      canApprove: boolean;
      scopeType: string;
    },
    adminUser?: any,
  ) {
    const existing = await this.databaseService.db
      .select()
      .from(schema.rolePermissions)
      .where(
        and(
          eq(schema.rolePermissions.role, data.role),
          eq(schema.rolePermissions.moduleKey, data.moduleKey),
        ),
      );

    let updated;
    if (existing.length > 0) {
      updated = await this.databaseService.db
        .update(schema.rolePermissions)
        .set({
          canCreate: data.canCreate,
          canRead: data.canRead,
          canUpdate: data.canUpdate,
          canDelete: data.canDelete,
          canApprove: data.canApprove,
          scopeType: data.scopeType,
          updatedAt: new Date(),
        })
        .where(eq(schema.rolePermissions.id, existing[0].id))
        .returning();
    } else {
      updated = await this.databaseService.db
        .insert(schema.rolePermissions)
        .values({
          role: data.role,
          moduleKey: data.moduleKey,
          canCreate: data.canCreate,
          canRead: data.canRead,
          canUpdate: data.canUpdate,
          canDelete: data.canDelete,
          canApprove: data.canApprove,
          scopeType: data.scopeType,
        })
        .returning();
    }

    await this.logAction({
      userId: adminUser?.id,
      userEmail: adminUser?.email,
      userName: adminUser?.name,
      action: 'ROLE_PERMISSION_UPDATED',
      targetResource: 'role_permissions',
      targetId: `${data.role}:${data.moduleKey}`,
      details: data,
    });

    return updated[0];
  }

  /**
   * Delete a custom system module
   */
  async deleteSystemModule(key: string, adminUser?: any) {
    const existing = await this.databaseService.db
      .select()
      .from(schema.systemModules)
      .where(eq(schema.systemModules.key, key));

    if (existing.length === 0) {
      throw new BadRequestException('ไม่พบโมดูลที่ต้องการลบ');
    }

    if (existing[0].isCore) {
      throw new BadRequestException(
        'ไม่สามารถลบโมดูลหลักของระบบ (Core Module) ได้',
      );
    }

    const deleted = await this.databaseService.db
      .delete(schema.systemModules)
      .where(eq(schema.systemModules.key, key))
      .returning();

    await this.logAction({
      userId: adminUser?.id,
      userEmail: adminUser?.email,
      userName: adminUser?.name,
      action: 'SYSTEM_MODULE_DELETED',
      targetResource: 'system_modules',
      targetId: key,
      details: { deletedKey: key, nameTh: existing[0].nameTh },
    });

    return deleted[0];
  }
  // Issue a new refresh token (UUID) and store it (30 day expiry)
  async issueRefreshToken(userId: string): Promise<string> {
    const token = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    await this.databaseService.db.insert(schema.refreshTokens).values({
      userId,
      token,
      expiresAt,
    });
    return token;
  }

  // Validate refresh token and return a new access token (static refresh token)
  async refreshAccessToken(
    refreshToken: string,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    const stored = await this.databaseService.db
      .select()
      .from(schema.refreshTokens)
      .where(eq(schema.refreshTokens.token, refreshToken))
      .then((r) => r[0]);
    if (!stored || stored.expiresAt < new Date()) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
    // Load user
    const user = await this.databaseService.db
      .select()
      .from(schema.users)
      .where(eq(schema.users.id, stored.userId))
      .then((r) => r[0]);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    if (!user.isActive) {
      throw new UnauthorizedException('บัญชีผู้ใช้นี้ยังไม่ถูกเปิดใช้งานหรือถูกระงับสิทธิ์');
    }
    const accessToken = (await this.generateToken(user)).accessToken;
    // Return same refresh token (static)
    return { accessToken, refreshToken };
  }

  // Logout: blacklist current access token and optionally delete refresh token
  async logout(accessToken: string, refreshToken?: string): Promise<void> {
    const token = accessToken.replace(/^Bearer\s+/i, '').trim();

    let expiresAt: Date | undefined;
    try {
      const decoded = this.jwtService.decode(token);
      if (decoded && decoded.exp) {
        expiresAt = new Date(decoded.exp * 1000);
      }
    } catch (e) {
      console.error('Failed to decode JWT expiration:', e);
    }
    if (!expiresAt) {
      expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    }

    await this.databaseService.db
      .insert(schema.tokenBlacklist)
      .values({
        token,
        expiresAt,
      })
      .onConflictDoNothing();

    if (refreshToken) {
      await this.databaseService.db
        .delete(schema.refreshTokens)
        .where(eq(schema.refreshTokens.token, refreshToken));
    }
  }

  // Helper used by JwtStrategy to verify blacklist
  async isTokenBlacklisted(token: string): Promise<boolean> {
    const blacklisted = await this.databaseService.db
      .select()
      .from(schema.tokenBlacklist)
      .where(eq(schema.tokenBlacklist.token, token))
      .then((r) => r[0]);
    return !!blacklisted;
  }
  async validateOrCreateUser(googleUser: GoogleUser) {
    const normalizedEmail = (googleUser.email || '').trim().toLowerCase();
    // Ensure only @crru.ac.th emails are allowed
    if (!normalizedEmail.endsWith('@crru.ac.th')) {
      throw new UnauthorizedException('กรุณาใช้อีเมล @crru.ac.th เท่านั้น');
    }
    // Upsert user based on Google info
    const user = await this.upsertUserFromGoogle({
      ...googleUser,
      email: normalizedEmail,
    });
    if (!user.isActive) {
      const isPendingApproval =
        Array.isArray(user.roles) &&
        user.roles.length === 1 &&
        user.roles[0] === 'GUEST';
      throw new UnauthorizedException(
        isPendingApproval
          ? 'บัญชีของคุณอยู่ระหว่างรอผู้ดูแลระบบ (Admin) อนุมัติสิทธิ์การใช้งาน'
          : 'บัญชีผู้ใช้นี้ถูกระงับการใช้งาน กรุณาติดต่อผู้ดูแลระบบ',
      );
    }
    return user;
  }

  async generateToken(user: any) {
    const payload = {
      sub: user.id,
      email: user.email,
      roles: user.roles,
      name: user.name,
      departmentId: user.departmentId ?? null,
    };

    return {
      accessToken: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
        roles: user.roles,
        departmentId: user.departmentId ?? null,
      },
    };
  }

  private async computeRolePermissions(roles: string[]) {
    const permissions: Record<
      string,
      {
        canCreate: boolean;
        canRead: boolean;
        canUpdate: boolean;
        canDelete: boolean;
        canApprove: boolean;
        scopeType: string;
      }
    > = {};

    if (roles.includes('ADMIN')) {
      const modules = await this.databaseService.db
        .select({ key: schema.systemModules.key })
        .from(schema.systemModules);
      for (const mod of modules) {
        permissions[mod.key] = {
          canCreate: true,
          canRead: true,
          canUpdate: true,
          canDelete: true,
          canApprove: true,
          scopeType: 'GLOBAL',
        };
      }
      return permissions;
    }

    if (roles.length > 0) {
      const validRoles = roles.filter(
        (r): r is 'ADMIN' | 'EDITOR' | 'STAFF' | 'GUEST' =>
          r === 'ADMIN' || r === 'EDITOR' || r === 'STAFF' || r === 'GUEST',
      );
      const rolePerms =
        validRoles.length > 0
          ? await this.databaseService.db
              .select()
              .from(schema.rolePermissions)
              .where(inArray(schema.rolePermissions.role, validRoles))
          : [];

      for (const p of rolePerms) {
        const prev = permissions[p.moduleKey];
        permissions[p.moduleKey] = {
          canCreate: (prev?.canCreate ?? false) || p.canCreate,
          canRead: (prev?.canRead ?? false) || p.canRead,
          canUpdate: (prev?.canUpdate ?? false) || p.canUpdate,
          canDelete: (prev?.canDelete ?? false) || p.canDelete,
          canApprove: (prev?.canApprove ?? false) || p.canApprove,
          scopeType: prev?.scopeType === 'GLOBAL' ? 'GLOBAL' : p.scopeType,
        };
      }
    }

    return permissions;
  }

  async getProfile(userId: string) {
    const result = await this.databaseService.db
      .select({
        id: schema.users.id,
        email: schema.users.email,
        name: schema.users.name,
        avatar: schema.users.avatar,
        roles: schema.users.roles,
        departmentId: schema.users.departmentId,
        isActive: schema.users.isActive,
        lastLoginAt: schema.users.lastLoginAt,
        createdAt: schema.users.createdAt,
      })
      .from(schema.users)
      .where(eq(schema.users.id, userId));

    const user = result[0];
    if (!user) return undefined;

    const roles = user.roles || [];
    const permissions = await this.computeRolePermissions(roles);

    if (!roles.includes('ADMIN')) {
      const overrides = await this.databaseService.db
        .select()
        .from(schema.userPermissions)
        .where(eq(schema.userPermissions.userId, userId));

      for (const o of overrides) {
        permissions[o.moduleKey] = {
          canCreate: o.canCreate,
          canRead: o.canRead,
          canUpdate: o.canUpdate,
          canDelete: o.canDelete,
          canApprove: o.canApprove,
          scopeType: o.scopeType,
        };
      }
    }

    return {
      ...user,
      permissions,
    };
  }

  async getAllUsers() {
    const allUsers = await this.databaseService.db
      .select({
        id: schema.users.id,
        email: schema.users.email,
        name: schema.users.name,
        avatar: schema.users.avatar,
        roles: schema.users.roles,
        departmentId: schema.users.departmentId,
        isActive: schema.users.isActive,
        lastLoginAt: schema.users.lastLoginAt,
        createdAt: schema.users.createdAt,
      })
      .from(schema.users);

    const overrideCounts = await this.databaseService.db
      .select({
        userId: schema.userPermissions.userId,
        count: sql<number>`count(*)::int`,
      })
      .from(schema.userPermissions)
      .groupBy(schema.userPermissions.userId);

    const countMap = new Map(overrideCounts.map((c) => [c.userId, c.count]));
    return allUsers.map((u) => ({
      ...u,
      customPermissionCount: countMap.get(u.id) || 0,
    }));
  }

  async getLinkableUsers() {
    return this.databaseService.db
      .select({
        id: schema.users.id,
        email: schema.users.email,
        name: schema.users.name,
        roles: schema.users.roles,
        departmentId: schema.users.departmentId,
        isActive: schema.users.isActive,
      })
      .from(schema.users)
      .orderBy(schema.users.email);
  }

  async getUserPermissions(userId: string) {
    const user = await this.databaseService.db
      .select({
        id: schema.users.id,
        email: schema.users.email,
        name: schema.users.name,
        roles: schema.users.roles,
      })
      .from(schema.users)
      .where(eq(schema.users.id, userId))
      .then((r) => r[0]);

    if (!user) {
      throw new BadRequestException('ไม่พบผู้ใช้งานในระบบ');
    }

    const modules = await this.databaseService.db
      .select()
      .from(schema.systemModules)
      .orderBy(schema.systemModules.id);

    const inheritedMap = await this.computeRolePermissions(user.roles || []);
    const overrides = await this.databaseService.db
      .select()
      .from(schema.userPermissions)
      .where(eq(schema.userPermissions.userId, userId));
    const overrideMap = new Map(overrides.map((o) => [o.moduleKey, o]));

    const emptyPerm = {
      canCreate: false,
      canRead: false,
      canUpdate: false,
      canDelete: false,
      canApprove: false,
      scopeType: 'GLOBAL',
    };

    return {
      user,
      isAdmin: (user.roles || []).includes('ADMIN'),
      modules: modules.map((mod) => {
        const inherited = inheritedMap[mod.key] || emptyPerm;
        const override = overrideMap.get(mod.key) || null;
        return {
          ...mod,
          inherited,
          override,
          effective: override
            ? {
                canCreate: override.canCreate,
                canRead: override.canRead,
                canUpdate: override.canUpdate,
                canDelete: override.canDelete,
                canApprove: override.canApprove,
                scopeType: override.scopeType,
              }
            : inherited,
        };
      }),
    };
  }

  async updateUserPermission(
    userId: string,
    data: {
      moduleKey: string;
      canCreate: boolean;
      canRead: boolean;
      canUpdate: boolean;
      canDelete: boolean;
      canApprove: boolean;
      scopeType?: string;
    },
    adminUser?: any,
  ) {
    const existing = await this.databaseService.db
      .select()
      .from(schema.userPermissions)
      .where(
        and(
          eq(schema.userPermissions.userId, userId),
          eq(schema.userPermissions.moduleKey, data.moduleKey),
        ),
      );

    let updated;
    if (existing.length > 0) {
      updated = await this.databaseService.db
        .update(schema.userPermissions)
        .set({
          canCreate: data.canCreate,
          canRead: data.canRead,
          canUpdate: data.canUpdate,
          canDelete: data.canDelete,
          canApprove: data.canApprove,
          scopeType: data.scopeType || 'GLOBAL',
          updatedAt: new Date(),
        })
        .where(eq(schema.userPermissions.id, existing[0].id))
        .returning();
    } else {
      updated = await this.databaseService.db
        .insert(schema.userPermissions)
        .values({
          userId,
          moduleKey: data.moduleKey,
          canCreate: data.canCreate,
          canRead: data.canRead,
          canUpdate: data.canUpdate,
          canDelete: data.canDelete,
          canApprove: data.canApprove,
          scopeType: data.scopeType || 'GLOBAL',
        })
        .returning();
    }

    await this.logAction({
      userId: adminUser?.id,
      userEmail: adminUser?.email,
      userName: adminUser?.name,
      action: 'USER_PERMISSION_UPDATED',
      targetResource: 'user_permissions',
      targetId: `${userId}:${data.moduleKey}`,
      details: data,
    });

    return updated[0];
  }

  async resetUserPermissions(
    userId: string,
    moduleKey?: string,
    adminUser?: any,
  ) {
    if (moduleKey) {
      await this.databaseService.db
        .delete(schema.userPermissions)
        .where(
          and(
            eq(schema.userPermissions.userId, userId),
            eq(schema.userPermissions.moduleKey, moduleKey),
          ),
        );
    } else {
      await this.databaseService.db
        .delete(schema.userPermissions)
        .where(eq(schema.userPermissions.userId, userId));
    }

    await this.logAction({
      userId: adminUser?.id,
      userEmail: adminUser?.email,
      userName: adminUser?.name,
      action: 'USER_PERMISSION_RESET',
      targetResource: 'user_permissions',
      targetId: moduleKey ? `${userId}:${moduleKey}` : userId,
      details: { userId, moduleKey: moduleKey || 'ALL' },
    });

    return { reset: true };
  }

  async updateUserDepartment(
    userId: string,
    departmentId: number | null,
    adminUser?: any,
  ) {
    const updated = await this.databaseService.db
      .update(schema.users)
      .set({ departmentId, updatedAt: new Date() })
      .where(eq(schema.users.id, userId))
      .returning();

    if (updated[0]) {
      await this.logAction({
        userId: adminUser?.id,
        userEmail: adminUser?.email,
        userName: adminUser?.name,
        action: 'USER_DEPARTMENT_UPDATE',
        targetResource: 'users',
        targetId: userId,
        details: { departmentId, targetUserEmail: updated[0].email },
      });
    }

    return updated[0];
  }

  async updateUserRoles(userId: string, roles: string[], adminUser?: any) {
    // Self-lockout protection: Admin cannot demote themselves from ADMIN
    if (adminUser && adminUser.id === userId && !roles.includes('ADMIN')) {
      throw new BadRequestException('ไม่สามารถปลดสิทธิ์ ADMIN ของตนเองได้');
    }

    const updated = await this.databaseService.db
      .update(schema.users)
      .set({ roles, updatedAt: new Date() })
      .where(eq(schema.users.id, userId))
      .returning();

    if (updated[0]) {
      await this.logAction({
        userId: adminUser?.id,
        userEmail: adminUser?.email,
        userName: adminUser?.name,
        action: 'USER_ROLES_UPDATE',
        targetResource: 'users',
        targetId: userId,
        details: { roles, targetUserEmail: updated[0].email },
      });
    }

    return updated[0];
  }

  async toggleUserActive(userId: string, isActive: boolean, adminUser?: any) {
    // Self-lockout protection: Admin cannot deactivate their own account
    if (adminUser && adminUser.id === userId && !isActive) {
      throw new BadRequestException('ไม่สามารถระงับการใช้งานบัญชีของตนเองได้');
    }

    const updated = await this.databaseService.db
      .update(schema.users)
      .set({ isActive, updatedAt: new Date() })
      .where(eq(schema.users.id, userId))
      .returning();

    if (updated[0]) {
      await this.logAction({
        userId: adminUser?.id,
        userEmail: adminUser?.email,
        userName: adminUser?.name,
        action: isActive ? 'USER_ACTIVATED' : 'USER_DEACTIVATED',
        targetResource: 'users',
        targetId: userId,
        details: { isActive, targetUserEmail: updated[0].email },
      });
    }

    return updated[0];
  }

  async deleteUser(userId: string, adminUser?: any) {
    // Self-lockout protection: Admin cannot delete themselves
    if (adminUser && adminUser.id === userId) {
      throw new BadRequestException('ไม่สามารถลบบัญชีของตนเองได้');
    }

    // 1. Unlink Staff Profiles (Set userId = NULL)
    await this.databaseService.db
      .update(schema.staffProfiles)
      .set({ userId: null })
      .where(eq(schema.staffProfiles.userId, userId));

    // 2. Unlink News (Set authorId = NULL)
    await this.databaseService.db
      .update(schema.news)
      .set({ authorId: null })
      .where(eq(schema.news.authorId, userId));

    // 3. Finally Delete User
    const deleted = await this.databaseService.db
      .delete(schema.users)
      .where(eq(schema.users.id, userId))
      .returning();

    if (deleted[0]) {
      await this.logAction({
        userId: adminUser?.id,
        userEmail: adminUser?.email,
        userName: adminUser?.name,
        action: 'USER_DELETED',
        targetResource: 'users',
        targetId: userId,
        details: { deletedEmail: deleted[0].email },
      });
    }

    return deleted[0];
  }

  // สำหรับ Dev Mode เท่านั้น
  async loginAsDevAdmin() {
    if (process.env.NODE_ENV === 'production') {
      throw new UnauthorizedException('Dev login is disabled in production');
    }
    const devEmail = 'social@crru.ac.th';

    // เช็คว่ามี user นี้หรือยัง
    const existing = await this.databaseService.db
      .select()
      .from(schema.users)
      .where(eq(schema.users.email, devEmail));

    let user = existing[0];

    if (!user) {
      // หากมีบัญชี Dev Admin เดิมที่ใช้ googleId = 'dev-admin-id' ให้อัปเดตอีเมลแทนการสร้างซ้ำ
      const existingDev = await this.databaseService.db
        .select()
        .from(schema.users)
        .where(eq(schema.users.googleId, 'dev-admin-id'));

      if (existingDev[0]) {
        const uniqueRoles = [
          ...new Set([...(existingDev[0].roles || []), 'ADMIN']),
        ];
        const updated = await this.databaseService.db
          .update(schema.users)
          .set({
            email: devEmail,
            roles: uniqueRoles,
            isActive: true,
            updatedAt: new Date(),
          })
          .where(eq(schema.users.id, existingDev[0].id))
          .returning();
        user = updated[0];
      } else {
        // สร้าง Admin ใหม่
        const newUser = await this.databaseService.db
          .insert(schema.users)
          .values({
            email: devEmail,
            googleId: 'dev-admin-id',
            name: 'Dev Admin',
            avatar: 'https://ui-avatars.com/api/?name=Admin&background=random',
            roles: ['ADMIN'],
            isActive: true,
          })
          .returning();
        user = newUser[0];
      }
    } else if (!user.roles || !user.roles.includes('ADMIN')) {
      // บังคับเพิ่มสิทธิ์ ADMIN ถ้ายังไม่มี
      const newRoles = [...(user.roles || []), 'ADMIN'];
      const uniqueRoles = [...new Set(newRoles)];

      const updated = await this.databaseService.db
        .update(schema.users)
        .set({ roles: uniqueRoles })
        .where(eq(schema.users.id, user.id))
        .returning();
      user = updated[0];
    }

    const tokenResult = await this.generateToken(user);
    const refreshToken = await this.issueRefreshToken(user.id);

    return {
      accessToken: tokenResult.accessToken,
      refreshToken,
      user: tokenResult.user,
    };
  }

  private isInitialAdminEmail(email: string): boolean {
    const raw = process.env.INITIAL_ADMIN_EMAILS || '';
    const allowlist = raw
      .split(',')
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean);
    return allowlist.includes(email.trim().toLowerCase());
  }

  // Helper method to upsert user based on Google info
  async upsertUserFromGoogle(googleUser: GoogleUser) {
    const email = googleUser.email.trim().toLowerCase();

    // Find existing user by email (case-insensitive)
    const existing = await this.databaseService.db
      .select()
      .from(schema.users)
      .where(sql`lower(${schema.users.email}) = ${email}`);

    // Find matching pre-registered staff profile by contactEmail (only auto-link if unambiguous)
    const matchedStaffRows = await this.databaseService.db
      .select({
        id: schema.staffProfiles.id,
        userId: schema.staffProfiles.userId,
        departmentId: schema.staffProfiles.departmentId,
      })
      .from(schema.staffProfiles)
      .where(sql`lower(${schema.staffProfiles.contactEmail}) = ${email}`)
      .limit(2);
    const matchedStaff =
      matchedStaffRows.length === 1 ? matchedStaffRows[0] : null;

    let user;
    if (existing.length === 0) {
      const isInitialAdmin = this.isInitialAdminEmail(email);
      const canAutoActivateStaff = Boolean(
        !isInitialAdmin && matchedStaff && !matchedStaff.userId,
      );

      // New users require Admin approval (isActive: false) unless listed in INITIAL_ADMIN_EMAILS
      // or pre-registered in staff_profiles with a matching @crru.ac.th contactEmail
      const inserted = await this.databaseService.db
        .insert(schema.users)
        .values({
          email,
          googleId: googleUser.googleId,
          name: googleUser.name,
          avatar: googleUser.avatar,
          roles: isInitialAdmin
            ? ['ADMIN', 'EDITOR', 'STAFF']
            : canAutoActivateStaff
              ? ['STAFF']
              : ['GUEST'],
          isActive: isInitialAdmin || canAutoActivateStaff,
          departmentId: canAutoActivateStaff ? matchedStaff!.departmentId : null,
          lastLoginAt: new Date(),
        })
        .returning();
      user = inserted[0];

      if (canAutoActivateStaff && user) {
        await this.databaseService.db
          .update(schema.staffProfiles)
          .set({ userId: user.id })
          .where(eq(schema.staffProfiles.id, matchedStaff!.id));

        await this.logAction({
          userId: user.id,
          userEmail: user.email,
          userName: user.name,
          action: 'USER_AUTO_LINKED_STAFF',
          targetResource: 'staff_profiles',
          targetId: matchedStaff!.id,
          details: { departmentId: matchedStaff!.departmentId },
        });
      }
    } else {
      const existingUser = existing[0];
      const isPendingGuest =
        !existingUser.isActive &&
        Array.isArray(existingUser.roles) &&
        existingUser.roles.length === 1 &&
        existingUser.roles[0] === 'GUEST';
      const shouldAutoActivate = Boolean(
        isPendingGuest && matchedStaff && !matchedStaff.userId,
      );
      const shouldAutoLinkOnly = Boolean(
        existingUser.isActive && matchedStaff && !matchedStaff.userId,
      );

      const updated = await this.databaseService.db
        .update(schema.users)
        .set({
          googleId: googleUser.googleId,
          name: googleUser.name,
          avatar: googleUser.avatar,
          lastLoginAt: new Date(),
          ...(shouldAutoActivate
            ? {
                roles: ['STAFF'],
                isActive: true,
                departmentId:
                  existingUser.departmentId ?? matchedStaff!.departmentId,
              }
            : shouldAutoLinkOnly && !existingUser.departmentId
              ? { departmentId: matchedStaff!.departmentId }
              : {}),
        })
        .where(eq(schema.users.id, existingUser.id))
        .returning();
      user = updated[0];

      if ((shouldAutoActivate || shouldAutoLinkOnly) && user && matchedStaff) {
        await this.databaseService.db
          .update(schema.staffProfiles)
          .set({ userId: user.id })
          .where(eq(schema.staffProfiles.id, matchedStaff.id));

        await this.logAction({
          userId: user.id,
          userEmail: user.email,
          userName: user.name,
          action: 'USER_AUTO_LINKED_STAFF',
          targetResource: 'staff_profiles',
          targetId: matchedStaff.id,
          details: {
            autoActivated: shouldAutoActivate,
            departmentId: matchedStaff.departmentId,
          },
        });
      }
    }

    return user;
  }
}
