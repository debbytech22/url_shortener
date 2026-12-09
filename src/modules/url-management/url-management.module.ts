import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ShortUrlOrmEntity } 
from './infrastructure/persistence/entities/shortUrlEntity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ShortUrlOrmEntity,
    ]),
  ],
  providers: [],
  exports: [],
})
export class UrlManagementModule {}