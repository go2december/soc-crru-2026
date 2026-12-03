import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { JournalService } from './journal.service';
import { CreateEditorialMemberDto } from './dto/create-editorial-member.dto';
import { UpdateEditorialMemberDto } from './dto/update-editorial-member.dto';
import {
  JwtAuthGuard,
  RolesGuard,
  Roles,
  PermissionGuard,
  RequirePermission,
} from 'shared/shared';

@Controller('journal/editorial-board')
export class JournalController {
  constructor(private readonly journalService: JournalService) {}

  @Get()
  findAllPublic() {
    return this.journalService.findAllPublic();
  }

  @Get('admin/all')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('journal', 'READ')
  findAllAdmin() {
    return this.journalService.findAllAdmin();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.journalService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('journal', 'CREATE')
  create(@Body() createDto: CreateEditorialMemberDto) {
    return this.journalService.create(createDto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('journal', 'UPDATE')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateEditorialMemberDto,
  ) {
    return this.journalService.update(id, updateDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('journal', 'DELETE')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.journalService.remove(id);
  }

  @Post('seed')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  seed() {
    return this.journalService.seedOfficialData();
  }
}
