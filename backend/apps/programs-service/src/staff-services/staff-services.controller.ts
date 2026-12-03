import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
} from '@nestjs/common';
import { StaffServicesService } from './staff-services.service';
import { CreateStaffServiceDto } from './dto/create-staff-service.dto';
import { UpdateStaffServiceDto } from './dto/update-staff-service.dto';
import { CreateStaffDocumentDto } from './dto/create-staff-document.dto';
import { UpdateStaffDocumentDto } from './dto/update-staff-document.dto';
import { JwtAuthGuard, PermissionGuard, RequirePermission } from 'shared/shared';

@Controller('staff-services')
export class StaffServicesController {
  constructor(private readonly staffServicesService: StaffServicesService) {}

  // ==========================================
  // Public Endpoints
  // ==========================================

  @Get()
  findAll(@Query('category') category?: string) {
    return this.staffServicesService.findAll({
      category,
      onlyPublished: true,
    });
  }

  @Get('documents')
  findAllDocs(@Query('category') category?: string) {
    return this.staffServicesService.findAllDocs({
      category,
      onlyPublished: true,
    });
  }

  // ==========================================
  // Admin Endpoints
  // ==========================================

  @Get('admin/all')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff_services', 'READ')
  findAllAdmin() {
    return this.staffServicesService.findAllAdmin();
  }

  @Get('admin/documents')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff_services', 'READ')
  findAllDocsAdmin() {
    return this.staffServicesService.findAllDocsAdmin();
  }

  @Post()
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff_services', 'CREATE')
  create(@Body() createDto: CreateStaffServiceDto) {
    return this.staffServicesService.create(createDto);
  }

  @Post('documents')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff_services', 'CREATE')
  createDoc(@Body() createDto: CreateStaffDocumentDto) {
    return this.staffServicesService.createDoc(createDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.staffServicesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff_services', 'UPDATE')
  update(@Param('id') id: string, @Body() updateDto: UpdateStaffServiceDto) {
    return this.staffServicesService.update(id, updateDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff_services', 'DELETE')
  remove(@Param('id') id: string) {
    return this.staffServicesService.remove(id);
  }

  @Patch('documents/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff_services', 'UPDATE')
  updateDoc(
    @Param('id') id: string,
    @Body() updateDto: UpdateStaffDocumentDto,
  ) {
    return this.staffServicesService.updateDoc(id, updateDto);
  }

  @Delete('documents/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('staff_services', 'DELETE')
  removeDoc(@Param('id') id: string) {
    return this.staffServicesService.removeDoc(id);
  }
}
