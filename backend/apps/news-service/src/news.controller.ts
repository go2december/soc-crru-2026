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
import { NewsService } from './news.service';
import { CreateNewsDto } from './dto/create-news.dto';
import { UpdateNewsDto } from './dto/update-news.dto';
import { JwtAuthGuard, PermissionGuard, RequirePermission } from 'shared/shared';

@Controller('news')
export class NewsController {
  constructor(private readonly newsService: NewsService) {}

  // Create News (ADMIN, EDITOR)
  @Post()
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('news', 'CREATE')
  create(@Body() createNewsDto: CreateNewsDto, @Req() req: any) {
    // Automatically set authorId from logged in user if not provided
    if (!createNewsDto.authorId) {
      createNewsDto.authorId = req.user.id;
    }
    return this.newsService.create(createNewsDto, req.user);
  }

  // Public: Get List
  @Get()
  findAll(
    @Query('category') category?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const pageNum = page ? parseInt(page, 10) : 1;
    const limitNum = limit ? parseInt(limit, 10) : 10;
    return this.newsService.findAllPublic(category, pageNum, limitNum);
  }

  // Admin: Get List (includes drafts)
  @Get('admin/all')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('news', 'READ')
  findAllAdmin(
    @Req() req: any,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const pageNum = page ? parseInt(page, 10) : 1;
    const limitNum = limit ? Math.min(parseInt(limit, 10), 100) : 10;
    return this.newsService.findAllAdmin(pageNum, limitNum, req.user);
  }

  // Public: Get by Slug
  @Get('slug/:slug')
  findBySlug(@Param('slug') slug: string) {
    return this.newsService.findBySlug(slug);
  }

  // Admin: Get by ID
  @Get(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('news', 'READ')
  findOne(@Param('id') id: string) {
    return this.newsService.findOne(id);
  }

  // Update News (ADMIN, EDITOR)
  @Patch(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('news', 'UPDATE')
  update(
    @Param('id') id: string,
    @Body() updateNewsDto: UpdateNewsDto,
    @Req() req: any,
  ) {
    return this.newsService.update(id, updateNewsDto, req.user);
  }

  // Approve News (ADMIN only)
  @Patch(':id/approve')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('news', 'APPROVE')
  approve(@Param('id') id: string, @Req() req: any) {
    return this.newsService.approve(id, req.user.id);
  }

  // Reject News (ADMIN only)
  @Patch(':id/reject')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('news', 'APPROVE')
  reject(
    @Param('id') id: string,
    @Body('reason') reason: string,
    @Req() req: any,
  ) {
    return this.newsService.reject(id, req.user.id, reason);
  }

  // Submit News for Review (EDITOR, ADMIN)
  @Patch(':id/submit-review')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('news', 'UPDATE')
  submitForReview(@Param('id') id: string) {
    return this.newsService.submitForReview(id);
  }

  // Delete News (ADMIN, EDITOR)
  @Delete(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('news', 'DELETE')
  remove(@Param('id') id: string, @Req() req: any) {
    return this.newsService.remove(id, req.user);
  }
}
