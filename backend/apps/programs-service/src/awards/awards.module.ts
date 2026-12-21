import { Module } from '@nestjs/common';
import { DatabaseModule } from 'db/database';
import { UploadModule } from 'upload/upload';
import { AwardsController } from './awards.controller';
import { AwardsService } from './awards.service';

@Module({
  imports: [DatabaseModule, UploadModule],
  controllers: [AwardsController],
  providers: [AwardsService],
  exports: [AwardsService],
})
export class AwardsModule {}
