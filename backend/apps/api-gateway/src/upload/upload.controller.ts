import {
  Controller,
  Post,
  Delete,
  Body,
  UseInterceptors,
  UploadedFile,
  UseGuards,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UploadService } from 'upload/upload';
import { JwtAuthGuard, PermissionGuard, RequirePermission } from 'shared/shared';

const IMAGE_UPLOAD_LIMITS = { fileSize: 10 * 1024 * 1024 }; // 10 MB
const DOC_UPLOAD_LIMITS = { fileSize: 25 * 1024 * 1024 }; // 25 MB

@Controller('upload')
@UseGuards(JwtAuthGuard, PermissionGuard) // Protect upload route
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post('staff')
  @RequirePermission('staff', ['CREATE', 'UPDATE'])
  @UseInterceptors(FileInterceptor('file', { limits: IMAGE_UPLOAD_LIMITS }))
  async uploadStaffImage(@UploadedFile() file: Express.Multer.File) {
    const imageUrl = await this.uploadService.saveStaffImage(file);
    return { url: imageUrl };
  }

  @Post('staff/me')
  @UseInterceptors(FileInterceptor('file', { limits: IMAGE_UPLOAD_LIMITS }))
  async uploadMyStaffImage(@UploadedFile() file: Express.Multer.File) {
    const imageUrl = await this.uploadService.saveStaffImage(file);
    return { url: imageUrl };
  }

  @Post('chiang-rai')
  @RequirePermission('chiang_rai', ['CREATE', 'UPDATE'])
  @UseInterceptors(FileInterceptor('file', { limits: IMAGE_UPLOAD_LIMITS }))
  async uploadChiangRaiImage(@UploadedFile() file: Express.Multer.File) {
    const imageUrl = await this.uploadService.saveChiangRaiImage(file);
    return { url: imageUrl };
  }

  @Post('research')
  @RequirePermission('research', ['CREATE', 'UPDATE'])
  @UseInterceptors(FileInterceptor('file', { limits: IMAGE_UPLOAD_LIMITS }))
  async uploadResearchImage(@UploadedFile() file: Express.Multer.File) {
    const imageUrl = await this.uploadService.saveResearchImage(file);
    return { url: imageUrl };
  }

  @Post('news')
  @RequirePermission('news', ['CREATE', 'UPDATE'])
  @UseInterceptors(FileInterceptor('file', { limits: IMAGE_UPLOAD_LIMITS }))
  async uploadNewsImage(@UploadedFile() file: Express.Multer.File) {
    const imageUrl = await this.uploadService.saveNewsImage(file);
    return { url: imageUrl };
  }

  @Post('news/attachment')
  @RequirePermission('news', ['CREATE', 'UPDATE'])
  @UseInterceptors(FileInterceptor('file', { limits: DOC_UPLOAD_LIMITS }))
  async uploadNewsAttachment(@UploadedFile() file: Express.Multer.File) {
    return this.uploadService.saveNewsAttachment(file);
  }

  @Post('course')
  @RequirePermission('short_courses', ['CREATE', 'UPDATE'])
  @UseInterceptors(FileInterceptor('file', { limits: IMAGE_UPLOAD_LIMITS }))
  async uploadCourseImage(@UploadedFile() file: Express.Multer.File) {
    const imageUrl = await this.uploadService.saveCourseImage(file);
    return { url: imageUrl };
  }

  @Post('banner')
  @RequirePermission('banners', ['CREATE', 'UPDATE'])
  @UseInterceptors(FileInterceptor('file', { limits: IMAGE_UPLOAD_LIMITS }))
  async uploadBannerImage(@UploadedFile() file: Express.Multer.File) {
    const imageUrl = await this.uploadService.saveBannerImage(file);
    return { url: imageUrl };
  }

  @Delete('banner')
  @RequirePermission('banners', ['UPDATE', 'DELETE'])
  async deleteBannerImage(@Body('url') url: string) {
    const deleted = await this.uploadService.deleteBannerImage(url);
    return { deleted };
  }

  @Delete('chiang-rai')
  @RequirePermission('chiang_rai', ['UPDATE', 'DELETE'])
  async deleteChiangRaiImage(@Body('url') url: string) {
    const deleted = await this.uploadService.deleteChiangRaiImage(url);
    return { deleted };
  }

  @Delete('research')
  @RequirePermission('research', ['UPDATE', 'DELETE'])
  async deleteResearchImage(@Body('url') url: string) {
    const deleted = await this.uploadService.deleteResearchImage(url);
    return { deleted };
  }

  @Delete('news')
  @RequirePermission('news', ['UPDATE', 'DELETE'])
  async deleteNewsFile(@Body('url') url: string) {
    const deleted = await this.uploadService.deleteNewsFile(url);
    return { deleted };
  }

  @Post('programs')
  @RequirePermission('programs', ['CREATE', 'UPDATE'])
  @UseInterceptors(FileInterceptor('file', { limits: DOC_UPLOAD_LIMITS }))
  async uploadProgramsFile(@UploadedFile() file: Express.Multer.File) {
    const fileUrl = await this.uploadService.saveProgramsFile(file);
    return { url: fileUrl };
  }

  @Delete('programs')
  @RequirePermission('programs', ['UPDATE', 'DELETE'])
  async deleteProgramsFile(@Body('url') url: string) {
    const deleted = await this.uploadService.deleteProgramsFile(url);
    return { deleted };
  }

  @Post('procurement')
  @RequirePermission('procurement', ['CREATE', 'UPDATE'])
  @UseInterceptors(FileInterceptor('file', { limits: DOC_UPLOAD_LIMITS }))
  async uploadProcurementFile(@UploadedFile() file: Express.Multer.File) {
    return this.uploadService.saveProcurementFile(file);
  }

  @Delete('procurement')
  @RequirePermission('procurement', ['UPDATE', 'DELETE'])
  async deleteProcurementFile(@Body('url') url: string) {
    const deleted = await this.uploadService.deleteProcurementFile(url);
    return { deleted };
  }

  @Post('awards')
  @RequirePermission('awards', ['CREATE', 'UPDATE'])
  @UseInterceptors(FileInterceptor('file', { limits: IMAGE_UPLOAD_LIMITS }))
  async uploadAwardImage(@UploadedFile() file: Express.Multer.File) {
    const imageUrl = await this.uploadService.saveAwardImage(file);
    return { url: imageUrl };
  }

  @Post('awards/attachment')
  @RequirePermission('awards', ['CREATE', 'UPDATE'])
  @UseInterceptors(FileInterceptor('file', { limits: DOC_UPLOAD_LIMITS }))
  async uploadAwardAttachment(@UploadedFile() file: Express.Multer.File) {
    return this.uploadService.saveAwardAttachment(file);
  }

  @Delete('awards')
  @RequirePermission('awards', ['UPDATE', 'DELETE'])
  async deleteAwardFile(@Body('url') url: string) {
    const deleted = await this.uploadService.deleteAwardFile(url);
    return { deleted };
  }

  @Post('site-settings')
  @RequirePermission('site_settings', ['CREATE', 'UPDATE'])
  @UseInterceptors(FileInterceptor('file', { limits: IMAGE_UPLOAD_LIMITS }))
  async uploadSiteSettingsImage(@UploadedFile() file: Express.Multer.File) {
    const imageUrl = await this.uploadService.saveSiteSettingsImage(file);
    return { url: imageUrl };
  }

  @Post('site-settings/attachment')
  @RequirePermission('site_settings', ['CREATE', 'UPDATE'])
  @UseInterceptors(FileInterceptor('file', { limits: DOC_UPLOAD_LIMITS }))
  async uploadSiteSettingsAttachment(
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.uploadService.saveSiteSettingsAttachment(file);
  }

  @Delete('site-settings')
  @RequirePermission('site_settings', ['UPDATE', 'DELETE'])
  async deleteSiteSettingsFile(@Body('url') url: string) {
    const deleted = await this.uploadService.deleteSiteSettingsFile(url);
    return { deleted };
  }
}
