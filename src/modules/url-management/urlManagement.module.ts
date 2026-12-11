
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ShortUrlEntity } from './entities/shortUrl.entity';
import { UrlManagementService } 
from './services/urlManagement.service';

import { UrlManagementController } 
from './controllers/urlManagement.controller';

import { ShortCodeGeneratorService } from './services/shortCodeGenerator.service';

@Module({
  imports: [
    // Registers the TypeORM repository for ShortUrlEntity.
    TypeOrmModule.forFeature([ShortUrlEntity]),
  ],

  // Makes the service available for dependency injection.
  providers: [UrlManagementService],

  // Registers the HTTP controller.
  controllers: [UrlManagementController],

  // Makes the service available to other modules if needed.
  exports: [UrlManagementService],
})
export class UrlManagementModule {}
