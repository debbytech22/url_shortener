import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ShortUrlEntity } from '../../entities/shortUrl.entity';
import { UrlManagementService } from './url-management.service';

describe('UrlManagementService', () => {
  let service: UrlManagementService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UrlManagementService,
        {
          provide: getRepositoryToken(ShortUrlEntity),
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<UrlManagementService>(UrlManagementService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
