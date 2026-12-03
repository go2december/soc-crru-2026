import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseService } from 'db/database';
import { UploadService } from 'upload/upload';
import { ChiangRaiService } from './chiang-rai.service';

describe('ChiangRaiService', () => {
  let service: ChiangRaiService;
  const mockUploadService = {
    deleteChiangRaiImage: jest.fn().mockResolvedValue(undefined),
  };

  const makeSelectChain = (rows: any[]) => ({
    from: jest.fn().mockReturnValue({
      where: jest.fn().mockReturnValue({
        limit: jest.fn().mockResolvedValue(rows),
      }),
    }),
  });

  const makeUpdateChain = (rows: any[]) => ({
    set: jest.fn().mockReturnValue({
      where: jest.fn().mockReturnValue({
        returning: jest.fn().mockResolvedValue(rows),
      }),
    }),
  });

  const makeDeleteChain = (rows: any[]) => ({
    where: jest.fn().mockReturnValue({
      returning: jest.fn().mockResolvedValue(rows),
    }),
  });

  const mockDb = {
    select: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ChiangRaiService,
        { provide: DatabaseService, useValue: { db: mockDb } },
        { provide: UploadService, useValue: mockUploadService },
      ],
    }).compile();

    service = module.get<ChiangRaiService>(ChiangRaiService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('cleans up only removed /uploads/chiang-rai/ files on updateArtifact', async () => {
    mockDb.select.mockReturnValue(
      makeSelectChain([
        {
          id: 'art-1',
          thumbnailUrl: '/uploads/chiang-rai/old-thumb.jpg',
          mediaUrls: [
            '/uploads/chiang-rai/keep.jpg',
            '/uploads/chiang-rai/remove.jpg',
            'https://example.com/external.jpg',
          ],
        },
      ]),
    );
    mockDb.update.mockReturnValue(
      makeUpdateChain([
        {
          id: 'art-1',
          thumbnailUrl: '/uploads/chiang-rai/new-thumb.jpg',
          mediaUrls: ['/uploads/chiang-rai/keep.jpg'],
        },
      ]),
    );

    await service.updateArtifact('art-1', {
      thumbnailUrl: '/uploads/chiang-rai/new-thumb.jpg',
      mediaUrls: ['/uploads/chiang-rai/keep.jpg'],
    });

    expect(mockUploadService.deleteChiangRaiImage).toHaveBeenCalledTimes(2);
    expect(mockUploadService.deleteChiangRaiImage).toHaveBeenCalledWith(
      '/uploads/chiang-rai/old-thumb.jpg',
    );
    expect(mockUploadService.deleteChiangRaiImage).toHaveBeenCalledWith(
      '/uploads/chiang-rai/remove.jpg',
    );
    expect(mockUploadService.deleteChiangRaiImage).not.toHaveBeenCalledWith(
      '/uploads/chiang-rai/keep.jpg',
    );
    expect(mockUploadService.deleteChiangRaiImage).not.toHaveBeenCalledWith(
      'https://example.com/external.jpg',
    );
  });

  it('cleans up all /uploads/chiang-rai/ files on deleteArtifact', async () => {
    mockDb.delete.mockReturnValue(
      makeDeleteChain([
        {
          id: 'art-2',
          thumbnailUrl: '/uploads/chiang-rai/thumb.jpg',
          mediaUrls: ['/uploads/chiang-rai/gallery-1.jpg'],
        },
      ]),
    );

    await service.deleteArtifact('art-2');

    expect(mockUploadService.deleteChiangRaiImage).toHaveBeenCalledTimes(2);
    expect(mockUploadService.deleteChiangRaiImage).toHaveBeenCalledWith(
      '/uploads/chiang-rai/thumb.jpg',
    );
    expect(mockUploadService.deleteChiangRaiImage).toHaveBeenCalledWith(
      '/uploads/chiang-rai/gallery-1.jpg',
    );
  });
});
