import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseService } from 'db/database';
import { UploadService } from 'upload/upload';
import { ResearchService } from './research.service';

describe('ResearchService', () => {
  let service: ResearchService;

  const mockUploadService = {
    deleteResearchFile: jest.fn().mockResolvedValue(undefined),
  };

  const mockDb = {
    select: jest.fn(),
    insert: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ResearchService,
        { provide: DatabaseService, useValue: { db: mockDb } },
        { provide: UploadService, useValue: mockUploadService },
      ],
    }).compile();

    service = module.get<ResearchService>(ResearchService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('throws ForbiddenException when non-ADMIN editor removes another department project', async () => {
    jest.spyOn(service, 'findOneAdmin').mockResolvedValue({
      id: 'proj-1',
      departmentId: 99,
      coverImageUrl: null,
      attachments: [],
    } as any);

    await expect(
      service.remove('proj-1', {
        roles: ['EDITOR'],
        departmentId: 1,
        permissionScope: { scopeType: 'DEPARTMENT', departmentId: 1 },
      }),
    ).rejects.toThrow(ForbiddenException);
  });

  it('rejects project member with neither staffProfileId nor externalName', async () => {
    await expect(
      service.create({
        titleTh: 'โครงการทดสอบ',
        members: [{ role: 'หัวหน้าโครงการ' }],
      } as any),
    ).rejects.toThrow(BadRequestException);
  });

  it('rejects project member with both staffProfileId and externalName', async () => {
    await expect(
      service.create({
        titleTh: 'โครงการทดสอบ',
        members: [
          {
            staffProfileId: 'staff-1',
            externalName: 'External Researcher',
            role: 'ผู้ร่วมวิจัย',
          },
        ],
      } as any),
    ).rejects.toThrow(BadRequestException);
  });
});
