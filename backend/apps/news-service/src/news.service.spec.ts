import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseService } from 'db/database';
import { UploadService } from 'upload/upload';
import { NewsService } from './news.service';

describe('NewsService', () => {
  let service: NewsService;

  const mockUploadService = {
    deleteNewsFile: jest.fn().mockResolvedValue(undefined),
  };

  const mockDb = {
    select: jest.fn(),
    update: jest.fn(),
  };

  const makeSelectWhere = (rows: any[]) => ({
    from: jest.fn().mockReturnValue({
      where: jest.fn().mockResolvedValue(rows),
    }),
  });

  const makeUpdateChain = (rows: any[]) => ({
    set: jest.fn().mockReturnValue({
      where: jest.fn().mockReturnValue({
        returning: jest.fn().mockResolvedValue(rows),
      }),
    }),
  });

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NewsService,
        { provide: DatabaseService, useValue: { db: mockDb } },
        { provide: UploadService, useValue: mockUploadService },
      ],
    }).compile();

    service = module.get<NewsService>(NewsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('throws NotFoundException when news item does not exist', async () => {
    mockDb.select.mockReturnValue(makeSelectWhere([]));
    await expect(service.findOne('missing-id')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('rejects update when non-ADMIN editor belongs to a different department', async () => {
    mockDb.select.mockReturnValue(
      makeSelectWhere([{ id: 'n-1', departmentId: 2, mediaUrls: [], attachments: [] }]),
    );

    await expect(
      service.update(
        'n-1',
        { title: 'Updated' } as any,
        {
          roles: ['EDITOR'],
          departmentId: 1,
          permissionScope: { scopeType: 'DEPARTMENT', departmentId: 1 },
        },
      ),
    ).rejects.toThrow(ForbiddenException);
  });

  it('downgrades non-ADMIN editor PUBLISHED attempt to PENDING_REVIEW and cleans removed files', async () => {
    mockDb.select.mockReturnValue(
      makeSelectWhere([
        {
          id: 'n-1',
          departmentId: 1,
          thumbnailUrl: '/uploads/news/old-thumb.jpg',
          mediaUrls: ['/uploads/news/keep.jpg', '/uploads/news/old.jpg'],
          attachments: [{ fileUrl: '/uploads/news/old.pdf' }],
          publicationStatus: 'DRAFT',
          isPublished: false,
          publishedAt: null,
        },
      ]),
    );

    const setSpy = jest.fn().mockReturnValue({
      where: jest.fn().mockReturnValue({
        returning: jest
          .fn()
          .mockResolvedValue([{ id: 'n-1', publicationStatus: 'PENDING_REVIEW' }]),
      }),
    });
    mockDb.update.mockReturnValue({ set: setSpy });

    const result = await service.update(
      'n-1',
      {
        thumbnailUrl: '/uploads/news/new-thumb.jpg',
        mediaUrls: ['/uploads/news/keep.jpg'],
        attachments: [],
        publicationStatus: 'PUBLISHED',
        isPublished: true,
      } as any,
      { roles: ['EDITOR'], departmentId: 1 },
    );

    expect(result.publicationStatus).toBe('PENDING_REVIEW');
    expect(setSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        publicationStatus: 'PENDING_REVIEW',
        isPublished: false,
      }),
    );
    expect(mockUploadService.deleteNewsFile).toHaveBeenCalledTimes(3);
    expect(mockUploadService.deleteNewsFile).toHaveBeenCalledWith(
      '/uploads/news/old-thumb.jpg',
    );
    expect(mockUploadService.deleteNewsFile).toHaveBeenCalledWith(
      '/uploads/news/old.jpg',
    );
    expect(mockUploadService.deleteNewsFile).toHaveBeenCalledWith(
      '/uploads/news/old.pdf',
    );
  });
});
