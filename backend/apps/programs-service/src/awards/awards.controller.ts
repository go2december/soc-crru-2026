import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard, PermissionGuard, RequirePermission } from 'shared/shared';
import { AwardsService } from './awards.service';
import { CreateAwardDto } from './dto/create-award.dto';
import { UpdateAwardDto } from './dto/update-award.dto';

@Controller('awards')
export class AwardsController {
  constructor(private readonly awardsService: AwardsService) {}

  @Get()
  findAllPublic(
    @Query('category') category?: string,
    @Query('year') year?: string,
    @Query('level') level?: string,
    @Query('departmentId') departmentId?: string,
    @Query('search') search?: string,
    @Query('featured') featured?: string,
    @Query('limit') limit?: string,
    @Query('page') page?: string,
  ) {
    return this.awardsService.findAllPublic({
      category,
      year: year ? Number(year) || undefined : undefined,
      level,
      departmentId: departmentId ? Number(departmentId) || undefined : undefined,
      search,
      featured: featured === 'true',
      limit: limit ? Number(limit) || undefined : undefined,
      page: page ? Number(page) || undefined : undefined,
    });
  }

  @Get('staff/:staffId')
  findByStaff(@Param('staffId', ParseUUIDPipe) staffId: string) {
    return this.awardsService.findByStaffId(staffId);
  }

  @Get('admin')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('awards', 'READ')
  findAllAdmin(
    @Query('category') category?: string,
    @Query('year') year?: string,
    @Query('search') search?: string,
  ) {
    return this.awardsService.findAllAdmin({
      category,
      year: year ? Number(year) || undefined : undefined,
      search,
    });
  }

  @Get('admin/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('awards', 'READ')
  findOneAdmin(@Param('id', ParseUUIDPipe) id: string) {
    return this.awardsService.findOneAdmin(id);
  }

  @Get(':id')
  findOnePublic(@Param('id', ParseUUIDPipe) id: string) {
    return this.awardsService.findOnePublic(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('awards', 'CREATE')
  create(@Body() dto: CreateAwardDto) {
    return this.awardsService.create(dto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('awards', 'UPDATE')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAwardDto,
  ) {
    return this.awardsService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('awards', 'DELETE')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.awardsService.remove(id);
  }
}
