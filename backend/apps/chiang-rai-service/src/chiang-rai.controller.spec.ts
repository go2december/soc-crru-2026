import { ValidationPipe } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PassportModule } from '@nestjs/passport';
import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseService } from 'db/database';
import { PERMISSION_CHECK_KEY } from 'shared/shared';
import { ChiangRaiController } from './chiang-rai.controller';
import { ChiangRaiService } from './chiang-rai.service';
import {
  CreateArtifactDto,
  CreateChiangRaiStaffDto,
  CreateLearningSiteDto,
  ImportChiangRaiStaffDto,
  UpdateChiangRaiConfigDto,
} from './dto/chiang-rai.dto';

describe('ChiangRaiController', () => {
  let controller: ChiangRaiController;
  let reflector: Reflector;

  const mockService = {
    createArtifact: jest.fn((b) => Promise.resolve([{ id: '1', ...b }])),
    updateArtifact: jest.fn((id, b) => Promise.resolve([{ id, ...b }])),
    deleteArtifact: jest.fn((id) => Promise.resolve([{ id }])),
    createStaff: jest.fn((b) => Promise.resolve([{ id: '1', ...b }])),
    importStaffFromFaculty: jest.fn((id, g, p) =>
      Promise.resolve([{ id: '1', facultyStaffId: id, staffGroup: g, position: p }]),
    ),
    updateConfig: jest.fn((b) => Promise.resolve([{ id: 1, ...b }])),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      imports: [PassportModule.register({ defaultStrategy: 'jwt' })],
      controllers: [ChiangRaiController],
      providers: [
        { provide: ChiangRaiService, useValue: mockService },
        { provide: DatabaseService, useValue: { db: {} } },
      ],
    }).compile();

    controller = module.get<ChiangRaiController>(ChiangRaiController);
    reflector = module.get<Reflector>(Reflector);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('attaches chiang_rai permission metadata on protected routes', () => {
    expect(
      reflector.get(PERMISSION_CHECK_KEY, controller.createArtifact),
    ).toEqual({ moduleKey: 'chiang_rai', action: 'CREATE' });
    expect(
      reflector.get(PERMISSION_CHECK_KEY, controller.updateConfig),
    ).toEqual({ moduleKey: 'chiang_rai', action: 'UPDATE' });
    expect(
      reflector.get(PERMISSION_CHECK_KEY, controller.deleteLearningSite),
    ).toEqual({ moduleKey: 'chiang_rai', action: 'DELETE' });
    expect(
      reflector.get(PERMISSION_CHECK_KEY, controller.getArticleById),
    ).toEqual({ moduleKey: 'chiang_rai', action: 'READ' });
  });

  it('defaults lastName to empty string when creating advisor staff', async () => {
    await controller.createStaff({
      staffGroup: 'ADVISOR',
      firstName: 'ดร.สมชาย',
      position: 'ที่ปรึกษา',
    });

    expect(mockService.createStaff).toHaveBeenCalledWith({
      staffGroup: 'ADVISOR',
      firstName: 'ดร.สมชาย',
      position: 'ที่ปรึกษา',
      lastName: '',
    });
  });

  describe('DTO ValidationPipe (whitelist + forbidNonWhitelisted)', () => {
    const pipe = new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    });

    it('accepts valid CreateArtifactDto', async () => {
      const result = await pipe.transform(
        {
          title: 'วัดร่องขุ่น',
          category: 'ARTS',
          mediaUrls: ['/uploads/chiang-rai/a.jpg'],
        },
        { type: 'body', metatype: CreateArtifactDto },
      );
      expect(result.title).toBe('วัดร่องขุ่น');
    });

    it('rejects missing title in CreateArtifactDto', async () => {
      await expect(
        pipe.transform(
          { category: 'HISTORY' },
          { type: 'body', metatype: CreateArtifactDto },
        ),
      ).rejects.toThrow();
    });

    it('rejects non-whitelisted fields in UpdateChiangRaiConfigDto', async () => {
      await expect(
        pipe.transform(
          { id: 1, heroTitle: 'ศูนย์เชียงรายศึกษา' },
          { type: 'body', metatype: UpdateChiangRaiConfigDto },
        ),
      ).rejects.toThrow();
    });

    it('accepts valid ImportChiangRaiStaffDto and rejects ADVISOR', async () => {
      const valid = await pipe.transform(
        {
          facultyStaffId: 'uuid-1',
          staffGroup: 'EXECUTIVE',
          position: 'ผู้อำนวยการ',
        },
        { type: 'body', metatype: ImportChiangRaiStaffDto },
      );
      expect(valid.staffGroup).toBe('EXECUTIVE');

      await expect(
        pipe.transform(
          {
            facultyStaffId: 'uuid-1',
            staffGroup: 'ADVISOR',
            position: 'ที่ปรึกษา',
          },
          { type: 'body', metatype: ImportChiangRaiStaffDto },
        ),
      ).rejects.toThrow();
    });

    it('allows CreateChiangRaiStaffDto without lastName for advisors', async () => {
      const valid = await pipe.transform(
        {
          staffGroup: 'ADVISOR',
          firstName: 'รศ.ดร.ล้านนา',
        },
        { type: 'body', metatype: CreateChiangRaiStaffDto },
      );
      expect(valid.firstName).toBe('รศ.ดร.ล้านนา');
    });

    it('validates location and Google Maps URL in CreateLearningSiteDto', async () => {
      const valid = await pipe.transform(
        {
          title: 'วัดร่องขุ่น',
          slug: 'wat-rong-khun',
          content: '<p>รายละเอียด</p>',
          location: 'อ.เมือง จ.เชียงราย',
          mapUrl: 'https://maps.app.goo.gl/example',
        },
        { type: 'body', metatype: CreateLearningSiteDto },
      );
      expect(valid.location).toBe('อ.เมือง จ.เชียงราย');
      expect(valid.mapUrl).toBe('https://maps.app.goo.gl/example');

      await expect(
        pipe.transform(
          {
            title: 'วัดร่องขุ่น',
            slug: 'wat-rong-khun',
            content: '<p>รายละเอียด</p>',
            mapUrl: 'javascript:alert(1)',
          },
          { type: 'body', metatype: CreateLearningSiteDto },
        ),
      ).rejects.toThrow();
    });
  });
});
