import {
  Controller,
  Get,
  Post,
  Req,
  Res,
  UseGuards,
  UseFilters,
  Param,
  Patch,
  Body,
  Delete as NestDelete,
  Query,
  ForbiddenException,
} from '@nestjs/common';
import { RolesEnum } from './roles.enum';
import { AuthService } from './auth.service';
import {
  GoogleAuthGuard,
  GoogleAuthExceptionFilter,
} from './guards/google-auth.guard';
import {
  JwtAuthGuard,
  RolesGuard,
  Roles,
  PermissionGuard,
  RequirePermission,
} from 'shared/shared';
import { extractTokenFromCookie } from 'shared/shared/strategies/jwt.strategy';
import type { Request, Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  private isSecureRequest(req: any): boolean {
    return Boolean(
      req?.secure ||
      req?.headers?.['x-forwarded-proto'] === 'https' ||
      process.env.COOKIE_SECURE === 'true',
    );
  }

  private setAuthCookie(req: any, res: Response, accessToken: string) {
    res.cookie('soc_admin_token', accessToken, {
      httpOnly: true,
      secure: this.isSecureRequest(req),
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  }

  private clearAuthCookie(req: any, res: Response) {
    res.clearCookie('soc_admin_token', {
      httpOnly: true,
      secure: this.isSecureRequest(req),
      sameSite: 'lax',
      path: '/',
    });
  }

  // เริ่มต้น Google OAuth Login
  @Get('google')
  @UseGuards(GoogleAuthGuard)
  async googleAuth() {
    // Guard จะ redirect ไป Google
  }

  // Dev Login (Bypass Google)
  @Get('dev/login')
  async devLogin(
    @Req() req: Request,
    @Res() res: Response,
    @Query('callbackPath') callbackPath?: string,
  ) {
    if (process.env.NODE_ENV === 'production') {
      throw new ForbiddenException('Dev login is disabled in production');
    }
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:4000';
    const cbPath =
      callbackPath && /^\/[a-zA-Z0-9/_-]+$/.test(callbackPath)
        ? callbackPath
        : '/admin/callback';
    try {
      const token = await this.authService.loginAsDevAdmin();
      this.setAuthCookie(req, res, token.accessToken);
      res.redirect(`${frontendUrl}${cbPath}`);
    } catch (error) {
      console.error('Dev Login Error:', error);
      const loginPath = cbPath.replace('/callback', '/login');
      res.redirect(
        `${frontendUrl}${loginPath}?error=${encodeURIComponent(error.message || 'Unknown error')}`,
      );
    }
  }

  // Dev Login (JSON response + HttpOnly cookie)
  @Post('dev/token')
  async devLoginToken(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    if (process.env.NODE_ENV === 'production') {
      throw new ForbiddenException('Dev login is disabled in production');
    }
    const token = await this.authService.loginAsDevAdmin();
    this.setAuthCookie(req, res, token.accessToken);
    return {
      accessToken: token.accessToken,
      refreshToken: token.refreshToken,
    };
  }

  @Post('refresh')
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body('refreshToken') refreshToken: string,
  ) {
    const result = await this.authService.refreshAccessToken(refreshToken);
    this.setAuthCookie(req, res, result.accessToken);
    return result;
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  async logout(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body('refreshToken') refreshToken?: string,
  ) {
    const accessToken =
      req.headers.authorization || extractTokenFromCookie(req) || '';
    if (accessToken) {
      await this.authService.logout(accessToken, refreshToken);
    }
    this.clearAuthCookie(req, res);
    return { message: 'Logged out' };
  }

  @Post('blacklist/check')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RolesEnum.ADMIN)
  async checkBlacklist(@Body('token') token: string) {
    const isBlacklisted = await this.authService.isTokenBlacklisted(token);
    return { isBlacklisted };
  }

  // Callback หลังจาก Google OAuth สำเร็จ
  @Get('google/callback')
  @UseGuards(GoogleAuthGuard)
  @UseFilters(GoogleAuthExceptionFilter)
  async googleAuthCallback(@Req() req: any, @Res() res: Response) {
    try {
      const user = await this.authService.validateOrCreateUser(req.user);
      const token = await this.authService.generateToken(user);

      this.setAuthCookie(req, res, token.accessToken);
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:4000';
      res.redirect(`${frontendUrl}/admin/callback`);
    } catch (error) {
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:4000';
      res.redirect(
        `${frontendUrl}/admin/auth-error?error=${encodeURIComponent(error.message)}`,
      );
    }
  }

  // ดึงข้อมูล Profile ของ User ที่ Login
  @Get('profile')
  @UseGuards(JwtAuthGuard)
  async getProfile(@Req() req: any) {
    return this.authService.getProfile(req.user.id);
  }

  // ดึงรายการ Users ทั้งหมด (Admin เท่านั้น)
  @Get('users')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RolesEnum.ADMIN)
  async getAllUsers() {
    return this.authService.getAllUsers();
  }

  // ดึงรายชื่อ Users แบบย่อสำหรับผูกบัญชีในโมดูลบุคลากร (ADMIN หรือ EDITOR ที่มีสิทธิ์ staff)
  @Get('users/linkable')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', ['CREATE', 'UPDATE'])
  async getLinkableUsers() {
    return this.authService.getLinkableUsers();
  }

  // ดึงรายการ Audit Logs (Admin เท่านั้น)
  @Get('audit-logs')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RolesEnum.ADMIN)
  async getAuditLogs(@Query('limit') limit?: string) {
    const parsed = limit ? parseInt(limit, 10) : 100;
    const limitNum = Number.isFinite(parsed)
      ? Math.min(Math.max(parsed, 1), 500)
      : 100;
    return this.authService.getAuditLogs(limitNum);
  }

  // ดึงข้อมูลนโยบายการจัดเก็บและสถิติการเก็บ Log (Admin เท่านั้น)
  @Get('audit-logs/retention')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RolesEnum.ADMIN)
  async getAuditRetentionStats() {
    return this.authService.getAuditRetentionStats();
  }

  // ล้าง Log เก่าตามนโยบาย (Admin เท่านั้น)
  @Post('audit-logs/prune')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RolesEnum.ADMIN)
  async pruneAuditLogs(@Body('days') days?: number) {
    return this.authService.pruneOldAuditLogs(days);
  }

  // ----------------------------------------------------
  // Dynamic Modules & Role Permissions Endpoints
  // ----------------------------------------------------

  // ดึงรายการโมดูลทั้งหมดพร้อมเมทริกซ์สิทธิ์ของแต่ละ Role
  @Get('modules-permissions')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RolesEnum.ADMIN)
  async getModulesWithPermissions() {
    return this.authService.getModulesWithPermissions();
  }

  // ลงทะเบียนโมดูลระบบใหม่ (Admin เท่านั้น)
  @Post('modules')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RolesEnum.ADMIN)
  async createSystemModule(@Body() body: any, @Req() req: any) {
    return this.authService.createSystemModule(body, req.user);
  }

  // อัปเดตสิทธิ์ของ Role ต่อโมดูล (Admin เท่านั้น)
  @Patch('permissions')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RolesEnum.ADMIN)
  async updateRolePermission(@Body() body: any, @Req() req: any) {
    return this.authService.updateRolePermission(body, req.user);
  }

  // ลบโมดูลระบบที่เพิ่มขึ้นมาเอง (Custom Module) (Admin เท่านั้น)
  @NestDelete('modules/:key')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RolesEnum.ADMIN)
  async deleteSystemModule(@Param('key') key: string, @Req() req: any) {
    return this.authService.deleteSystemModule(key, req.user);
  }

  // อัปเดต Roles ของ User (Admin เท่านั้น)
  @Patch('users/:id/role')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RolesEnum.ADMIN)
  async updateUserRole(
    @Param('id') id: string,
    @Body('roles') roles: string[],
    @Req() req: any,
  ) {
    return this.authService.updateUserRoles(id, roles, req.user);
  }

  // ดึงสิทธิ์รายบุคคลของ User (Admin เท่านั้น)
  @Get('users/:id/permissions')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RolesEnum.ADMIN)
  async getUserPermissions(@Param('id') id: string) {
    return this.authService.getUserPermissions(id);
  }

  // กำหนดสิทธิ์รายบุคคลของ User ต่อโมดูล (Admin เท่านั้น)
  @Patch('users/:id/permissions')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RolesEnum.ADMIN)
  async updateUserPermission(
    @Param('id') id: string,
    @Body() body: any,
    @Req() req: any,
  ) {
    return this.authService.updateUserPermission(id, body, req.user);
  }

  // รีเซ็ตสิทธิ์รายบุคคลกลับไปใช้สิทธิ์ตาม Role (Admin เท่านั้น)
  @NestDelete('users/:id/permissions')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RolesEnum.ADMIN)
  async resetUserPermissions(
    @Param('id') id: string,
    @Query('moduleKey') moduleKey?: string,
    @Req() req?: any,
  ) {
    return this.authService.resetUserPermissions(id, moduleKey, req?.user);
  }

  // อัปเดต สังกัด/สาขาวิชา ของ User (Admin เท่านั้น)
  @Patch('users/:id/department')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RolesEnum.ADMIN)
  async updateUserDepartment(
    @Param('id') id: string,
    @Body('departmentId') departmentId: number | null,
    @Req() req: any,
  ) {
    return this.authService.updateUserDepartment(id, departmentId, req.user);
  }

  // เปิด/ปิดการใช้งาน User (Admin เท่านั้น)
  @Patch('users/:id/active')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RolesEnum.ADMIN)
  async toggleUserActive(
    @Param('id') id: string,
    @Body('isActive') isActive: boolean,
    @Req() req: any,
  ) {
    return this.authService.toggleUserActive(id, isActive, req.user);
  }

  // ลบผู้ใช้ (Admin เท่านั้น)
  @NestDelete('users/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RolesEnum.ADMIN)
  async deleteUser(@Param('id') id: string, @Req() req: any) {
    return this.authService.deleteUser(id, req.user);
  }
}
