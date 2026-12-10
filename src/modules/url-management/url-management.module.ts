import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UrlManagementController } from './controllers/url-management/url-management.controller';
import { ShortUrlEntity } from './entities/shortUrl.entity';
import { UrlManagementService } from './services/url-management/url-management.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([ShortUrlEntity]),
  ],
  providers: [UrlManagementService],
  exports: [],
  controllers: [UrlManagementController],
})
export class UrlManagementModule {}