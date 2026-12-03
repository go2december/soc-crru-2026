import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ChiangRaiService } from './chiang-rai.service';
import { JwtAuthGuard, PermissionGuard, RequirePermission } from 'shared/shared';
import {
  CreateActivityDto,
  CreateArticleDto,
  CreateArtifactDto,
  CreateChiangRaiStaffDto,
  CreateLearningSiteDto,
  ImportChiangRaiStaffDto,
  UpdateActivityDto,
  UpdateArticleDto,
  UpdateArtifactDto,
  UpdateChiangRaiConfigDto,
  UpdateChiangRaiStaffDto,
  UpdateLearningSiteDto,
} from './dto/chiang-rai.dto';

@Controller('chiang-rai')
export class ChiangRaiController {
  constructor(private readonly service: ChiangRaiService) {}

  @Get('identities')
  async getIdentities() {
    return this.service.getAllIdentities();
  }

  @Get('stats')
  async getStats() {
    return this.service.getStats();
  }

  @Get('search')
  async search(@Query('q') q: string) {
    return this.service.search(q);
  }

  @Get('artifacts')
  async getArtifacts(
    @Query('category') category?: any,
    @Query('q') q?: string,
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '12',
  ) {
    return this.service.getArtifacts(category, q, Number(page), Number(limit));
  }

  @Get('artifacts/:id')
  async getArtifactById(@Param('id') id: string) {
    return this.service.getArtifactById(id);
  }

  @Post('artifacts')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'CREATE')
  async createArtifact(@Body() body: CreateArtifactDto) {
    return this.service.createArtifact(body as any);
  }

  @Put('artifacts/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'UPDATE')
  async updateArtifact(
    @Param('id') id: string,
    @Body() body: UpdateArtifactDto,
  ) {
    return this.service.updateArtifact(id, body as any);
  }

  @Delete('artifacts/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'DELETE')
  async deleteArtifact(@Param('id') id: string) {
    return this.service.deleteArtifact(id);
  }

  @Get('articles')
  async getArticles() {
    return this.service.getArticles();
  }

  @Get('articles/by-id/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'READ')
  async getArticleById(@Param('id') id: string) {
    return this.service.getArticleById(id);
  }

  @Get('articles/:slug')
  async getArticleBySlug(@Param('slug') slug: string) {
    return this.service.getArticleBySlug(slug);
  }

  @Post('articles')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'CREATE')
  async createArticle(@Body() body: CreateArticleDto) {
    return this.service.createArticle(body as any);
  }

  @Put('articles/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'UPDATE')
  async updateArticle(
    @Param('id') id: string,
    @Body() body: UpdateArticleDto,
  ) {
    return this.service.updateArticle(id, body as any);
  }

  @Delete('articles/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'DELETE')
  async deleteArticle(@Param('id') id: string) {
    return this.service.deleteArticle(id);
  }

  @Get('activities')
  async getActivities(
    @Query('type') type?: 'NEWS' | 'EVENT' | 'ANNOUNCEMENT',
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10',
  ) {
    return this.service.getActivities(type, Number(page), Number(limit));
  }

  @Get('activities/by-id/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'READ')
  async getActivityById(@Param('id') id: string) {
    return this.service.getActivityById(id);
  }

  @Get('activities/:slug')
  async getActivityBySlug(@Param('slug') slug: string) {
    return this.service.getActivityBySlug(slug);
  }

  @Post('activities')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'CREATE')
  async createActivity(@Body() body: CreateActivityDto) {
    return this.service.createActivity(body as any);
  }

  @Put('activities/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'UPDATE')
  async updateActivity(
    @Param('id') id: string,
    @Body() body: UpdateActivityDto,
  ) {
    return this.service.updateActivity(id, body as any);
  }

  @Delete('activities/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'DELETE')
  async deleteActivity(@Param('id') id: string) {
    return this.service.deleteActivity(id);
  }

  @Get('staff')
  async getStaff() {
    return this.service.getStaff();
  }

  @Get('staff/:group')
  async getStaffByGroup(
    @Param('group') group: 'ADVISOR' | 'EXECUTIVE' | 'COMMITTEE',
  ) {
    return this.service.getStaffByGroup(group);
  }

  @Post('staff')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'CREATE')
  async createStaff(@Body() body: CreateChiangRaiStaffDto) {
    return this.service.createStaff({
      ...body,
      lastName: body.lastName ?? '',
    } as any);
  }

  @Put('staff/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'UPDATE')
  async updateStaff(
    @Param('id') id: string,
    @Body() body: UpdateChiangRaiStaffDto,
  ) {
    return this.service.updateStaff(id, body as any);
  }

  @Delete('staff/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'DELETE')
  async deleteStaff(@Param('id') id: string) {
    return this.service.deleteStaff(id);
  }

  @Get('admin/faculty-staff')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'READ')
  async getFacultyStaffList() {
    return this.service.getFacultyStaffList();
  }

  @Post('staff/import')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'CREATE')
  async importStaff(@Body() body: ImportChiangRaiStaffDto) {
    return this.service.importStaffFromFaculty(
      body.facultyStaffId,
      body.staffGroup,
      body.position,
    );
  }

  @Get('config')
  async getConfig() {
    return this.service.getConfig();
  }

  @Put('config')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'UPDATE')
  async updateConfig(@Body() body: UpdateChiangRaiConfigDto) {
    return this.service.updateConfig(body as any);
  }

  // --- Learning Sites (แหล่งเรียนรู้ทางวัฒนธรรม - Blog) ---
  @Get('learning-sites')
  async getLearningSites(
    @Query('q') q?: string,
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '12',
  ) {
    return this.service.getLearningSites(q, Number(page), Number(limit));
  }

  @Get('learning-sites/by-id/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'READ')
  async getLearningSiteById(@Param('id') id: string) {
    return this.service.getLearningSiteById(id);
  }

  @Get('learning-sites/:slug')
  async getLearningSiteBySlug(@Param('slug') slug: string) {
    return this.service.getLearningSiteBySlug(slug);
  }

  @Post('learning-sites')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'CREATE')
  async createLearningSite(@Body() body: CreateLearningSiteDto) {
    return this.service.createLearningSite(body as any);
  }

  @Put('learning-sites/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'UPDATE')
  async updateLearningSite(
    @Param('id') id: string,
    @Body() body: UpdateLearningSiteDto,
  ) {
    return this.service.updateLearningSite(id, body as any);
  }

  @Delete('learning-sites/:id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('chiang_rai', 'DELETE')
  async deleteLearningSite(@Param('id') id: string) {
    return this.service.deleteLearningSite(id);
  }

  @Get('learning-site-categories')
  async getLearningSiteCategories() {
    return this.service.getLearningSiteCategories();
  }

  @Get('tags')
  async getAllTags() {
    return this.service.getAllTags();
  }
}
