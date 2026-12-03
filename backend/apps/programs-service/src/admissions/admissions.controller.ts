import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { AdmissionsService } from './admissions.service';
import { JwtAuthGuard, PermissionGuard, RequirePermission } from 'shared/shared';

@Controller('admissions')
export class AdmissionsController {
  constructor(private readonly admissionsService: AdmissionsService) {}

  // ==========================
  // CONFIG
  // ==========================
  @Get('config')
  getConfig() {
    return this.admissionsService.getConfig();
  }

  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('admissions', 'UPDATE')
  @Patch('config')
  updateConfig(@Body() body: any) {
    return this.admissionsService.updateConfig(body);
  }

  // ==========================
  // SCHEDULES
  // ==========================
  @Get('schedules')
  getSchedules() {
    return this.admissionsService.getSchedules();
  }

  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('admissions', 'CREATE')
  @Post('schedules')
  createSchedule(@Body() body: any) {
    return this.admissionsService.createSchedule(body);
  }

  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('admissions', 'UPDATE')
  @Patch('schedules/order')
  updateSchedulesOrder(@Body() body: any[]) {
    return this.admissionsService.updateSchedulesOrder(body);
  }

  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('admissions', 'UPDATE')
  @Patch('schedules/:id')
  updateSchedule(@Param('id') id: string, @Body() body: any) {
    return this.admissionsService.updateSchedule(id, body);
  }

  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('admissions', 'DELETE')
  @Delete('schedules/:id')
  deleteSchedule(@Param('id') id: string) {
    return this.admissionsService.deleteSchedule(id);
  }

  // ==========================
  // DOCUMENTS
  // ==========================
  @Get('documents')
  getDocuments() {
    return this.admissionsService.getDocuments();
  }

  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('admissions', 'CREATE')
  @Post('documents')
  createDocument(@Body() body: any) {
    return this.admissionsService.createDocument(body);
  }

  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('admissions', 'UPDATE')
  @Patch('documents/order')
  updateDocumentsOrder(@Body() body: any[]) {
    return this.admissionsService.updateDocumentsOrder(body);
  }

  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('admissions', 'UPDATE')
  @Patch('documents/:id')
  updateDocument(@Param('id') id: string, @Body() body: any) {
    return this.admissionsService.updateDocument(id, body);
  }

  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('admissions', 'DELETE')
  @Delete('documents/:id')
  deleteDocument(@Param('id') id: string) {
    return this.admissionsService.deleteDocument(id);
  }
}
