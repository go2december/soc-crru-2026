import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  Res,
  Req,
} from '@nestjs/common';
import { StaffService } from './staff.service';
import { OpenAlexService } from './openalex.service';
import { CreateStaffDto } from './dto/create-staff.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';
import { UpdateSelfStaffDto } from './dto/update-self-staff.dto';
import { CreatePositionDto, UpdatePositionDto } from './dto/position.dto';
import {
  CreateResumeRequestDto,
  ApproveResumeRequestDto,
} from './dto/create-resume-request.dto';
import {
  JwtAuthGuard,
  PermissionGuard,
  RequirePermission,
  assertDepartmentScope,
} from 'shared/shared';

@Controller('staff')
export class StaffController {
  constructor(
    private readonly staffService: StaffService,
    private readonly openAlexService: OpenAlexService,
  ) {}

  @Post()
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'CREATE')
  create(@Body() createStaffDto: CreateStaffDto, @Req() req: any) {
    return this.staffService.create(createStaffDto, req.user);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getMyProfile(@Req() req: any) {
    return this.staffService.findByUserId(req.user.id);
  }

  @Patch('me')
  @UseGuards(JwtAuthGuard)
  updateMyProfile(@Req() req: any, @Body() dto: UpdateSelfStaffDto) {
    return this.staffService.updateByUserId(req.user.id, dto);
  }

  @Post('me/sync-openalex')
  @UseGuards(JwtAuthGuard)
  async syncMyOpenAlex(@Req() req: any) {
    const profile = await this.staffService.findByUserId(req.user.id);
    if (!profile) {
      return { synced: 0, message: 'ยังไม่ได้เชื่อมโยงโปรไฟล์บุคลากร' };
    }
    return this.openAlexService.syncStaffById(profile.id);
  }

  @Get()
  findAll(@Query('page') page?: string, @Query('limit') limit?: string) {
    const pageNumber = page ? parseInt(page, 10) : 1;
    const limitNumber = limit ? parseInt(limit, 10) : 100;
    return this.staffService.findAll(pageNumber, limitNumber);
  }

  // --- Academic Positions ---

  @Get('academic-positions')
  findAllAcademicPositions() {
    return this.staffService.findAllAcademicPositions();
  }

  @Post('academic-positions')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'CREATE')
  createAcademicPosition(@Body() dto: CreatePositionDto) {
    return this.staffService.createAcademicPosition(dto);
  }

  @Patch('academic-positions/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'UPDATE')
  updateAcademicPosition(
    @Param('id') id: string,
    @Body() dto: UpdatePositionDto,
  ) {
    return this.staffService.updateAcademicPosition(+id, dto);
  }

  @Delete('academic-positions/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'DELETE')
  removeAcademicPosition(@Param('id') id: string) {
    return this.staffService.removeAcademicPosition(+id);
  }

  // --- Admin Positions ---

  @Get('admin-positions')
  findAllAdminPositions() {
    return this.staffService.findAllAdminPositions();
  }

  @Post('admin-positions')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'CREATE')
  createAdminPosition(@Body() dto: CreatePositionDto) {
    return this.staffService.createAdminPosition(dto);
  }

  @Patch('admin-positions/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'UPDATE')
  updateAdminPosition(@Param('id') id: string, @Body() dto: UpdatePositionDto) {
    return this.staffService.updateAdminPosition(+id, dto);
  }

  @Delete('admin-positions/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'DELETE')
  removeAdminPosition(@Param('id') id: string) {
    return this.staffService.removeAdminPosition(+id);
  }

  // --- Resume & Speaker Bio Requests (PDPA Compliance) ---

  @Get('captcha-challenge')
  getCaptchaChallenge() {
    return this.staffService.generateCaptchaChallenge();
  }

  @Post('resume-requests')
  createResumeRequest(@Body() dto: CreateResumeRequestDto) {
    return this.staffService.createResumeRequest(dto);
  }

  @Get('resume-requests')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'READ')
  findAllResumeRequests(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('status') status?: string,
  ) {
    const pageNum = page ? parseInt(page, 10) : 1;
    const limitNum = limit ? parseInt(limit, 10) : 20;
    return this.staffService.findAllResumeRequests(pageNum, limitNum, status);
  }

  @Get('resume-requests/stats')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'READ')
  getResumeRequestStats() {
    return this.staffService.getResumeRequestStats();
  }

  @Get('resume-requests/export')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'READ')
  async exportResumeRequests(
    @Query('type') type: string = 'detailed',
    @Res() res: any,
  ) {
    const csvContent = await this.staffService.exportResumeRequests(
      type as 'detailed' | 'summary',
    );
    const fileName =
      type === 'summary'
        ? 'resume-requests-summary.csv'
        : 'resume-requests-detailed.csv';
    res.set({
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${fileName}"`,
    });
    return res.send(Buffer.from('\uFEFF' + csvContent, 'utf-8'));
  }

  @Post('resume-requests/:id/approve')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'APPROVE')
  approveResumeRequest(@Param('id') id: string, @Req() req: any) {
    const userId = req.user?.id;
    return this.staffService.approveResumeRequest(id, userId);
  }

  @Post('resume-requests/:id/reject')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'APPROVE')
  rejectResumeRequest(
    @Param('id') id: string,
    @Body() dto: ApproveResumeRequestDto,
    @Req() req: any,
  ) {
    const userId = req.user?.id;
    return this.staffService.rejectResumeRequest(
      id,
      dto.rejectionReason || '',
      userId,
    );
  }

  @Get(':id/resume-preview')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'READ')
  async previewResumePdf(@Param('id') id: string, @Res() res: any) {
    try {
      const { buffer, fileName } =
        await this.staffService.getResumePdfPreview(id);
      const encodedFileName = encodeURIComponent(fileName);
      res.set({
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="official-speaker-bio.pdf"; filename*=UTF-8''${encodedFileName}`,
        'Content-Length': buffer.length.toString(),
      });
      return res.end(buffer);
    } catch (err: any) {
      console.error(
        `[previewResumePdf] Error generating preview for staffId ${id}:`,
        err,
      );
      return res.status(err.status || 500).json({
        statusCode: err.status || 500,
        message: err.message || 'Error generating PDF preview',
      });
    }
  }

  @Post('sync-openalex-all')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'UPDATE')
  syncOpenAlexAll() {
    return this.openAlexService.syncAllStaff();
  }

  @Post(':id/sync-openalex')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'UPDATE')
  async syncOpenAlexOne(@Param('id') id: string, @Req() req: any) {
    const staff = await this.staffService.findOne(id);
    assertDepartmentScope(req.user, staff.departmentId, 'ข้อมูลบุคลากร');
    return this.openAlexService.syncStaffById(id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.staffService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'UPDATE')
  update(
    @Param('id') id: string,
    @Body() updateStaffDto: UpdateStaffDto,
    @Req() req: any,
  ) {
    return this.staffService.update(id, updateStaffDto, req.user);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff', 'DELETE')
  remove(@Param('id') id: string, @Req() req: any) {
    return this.staffService.remove(id, req.user);
  }
}
