import { Test, TestingModule } from '@nestjs/testing';
import { UrlManagementController } from './url-management.controller';

describe('UrlManagementController', () => {
  let controller: UrlManagementController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UrlManagementController],
    }).compile();

    controller = module.get<UrlManagementController>(UrlManagementController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
