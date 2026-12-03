import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  Query,
} from '@nestjs/common';
import { ProcurementService } from './procurement.service';
import {
  CreateProcurementDto,
  ProcurementDocumentInputDto,
} from './dto/create-procurement.dto';
import { UpdateProcurementDto } from './dto/update-procurement.dto';
import { QueryProcurementDto } from './dto/query-procurement.dto';
import { JwtAuthGuard, PermissionGuard, RequirePermission } from 'shared/shared';

@Controller('procurement')
export class ProcurementController {
  constructor(private readonly procurementService: ProcurementService) {}

  // 1. Public: Get List
  @Get()
  findAllPublic(@Query() query: QueryProcurementDto) {
    return this.procurementService.findAll(query, true);
  }

  // 2. Admin: Get List (Includes Drafts/Unpublished)
  @Get('admin/all')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('procurement', 'READ')
  findAllAdmin(@Query() query: QueryProcurementDto) {
    return this.procurementService.findAll(query, false);
  }

  // 3. Public: Get Single by ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.procurementService.findOne(id);
  }

  // 4. Admin: Create Record
  @Post()
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('procurement', 'CREATE')
  create(@Body() createDto: CreateProcurementDto, @Req() req: any) {
    const userId = req.user?.id;
    return this.procurementService.create(createDto, userId);
  }

  // 5. Admin/Editor: Update Record
  @Patch(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('procurement', 'UPDATE')
  update(
    @Param('id') id: string,
    @Body() updateDto: UpdateProcurementDto,
    @Req() req: any,
  ) {
    return this.procurementService.update(id, updateDto, req.user);
  }

  // 5.1 Admin: Approve Procurement
  @Patch(':id/approve')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('procurement', 'APPROVE')
  approve(@Param('id') id: string, @Req() req: any) {
    return this.procurementService.approve(id, req.user.id);
  }

  // 5.2 Admin: Reject Procurement
  @Patch(':id/reject')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('procurement', 'APPROVE')
  reject(
    @Param('id') id: string,
    @Body('reason') reason: string,
    @Req() req: any,
  ) {
    return this.procurementService.reject(id, req.user.id, reason);
  }

  // 5.3 Editor/Staff: Submit for Review
  @Patch(':id/submit-review')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('procurement', 'UPDATE')
  submitForReview(@Param('id') id: string) {
    return this.procurementService.submitForReview(id);
  }

  // 6. Admin: Delete Record
  @Delete(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('procurement', 'DELETE')
  remove(@Param('id') id: string, @Req() req: any) {
    return this.procurementService.remove(id, req.user);
  }

  // 7. Admin: Add document to record
  @Post(':id/documents')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('procurement', 'UPDATE')
  addDocument(
    @Param('id') id: string,
    @Body() docDto: ProcurementDocumentInputDto,
  ) {
    return this.procurementService.addDocument(id, docDto);
  }

  // 8. Admin: Delete document from record
  @Delete(':id/documents/:docId')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('procurement', 'UPDATE')
  removeDocument(@Param('id') id: string, @Param('docId') docId: string) {
    return this.procurementService.removeDocument(id, docId);
  }
}
