import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { DatabaseModule } from 'db/database';
import { UploadModule } from 'upload/upload';
import { ProgramsModule } from './programs.module';
import { DepartmentsModule } from './departments/departments.module';
import { AdmissionsModule } from './admissions/admissions.module';
import { ShortCoursesModule } from './short-courses/short-courses.module';
import { StudentServicesModule } from './student-services/student-services.module';
import { StaffServicesModule } from './staff-services/staff-services.module';
import { SiteSettingsModule } from './site-settings/site-settings.module';
import { BannersModule } from './banners/banners.module';
import { AwardsModule } from './awards/awards.module';

@Module({
  imports: [
    DatabaseModule,
    UploadModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    ProgramsModule,
    DepartmentsModule,
    AdmissionsModule,
    ShortCoursesModule,
    StudentServicesModule,
    StaffServicesModule,
    SiteSettingsModule,
    BannersModule,
    AwardsModule,
  ],
  exports: [
    ProgramsModule,
    DepartmentsModule,
    AdmissionsModule,
    ShortCoursesModule,
    StudentServicesModule,
    StaffServicesModule,
    SiteSettingsModule,
    BannersModule,
    AwardsModule,
  ],
})
export class ProgramsServiceModule {}
