import {
  ShortUrl,
  ShortUrlStatus,
} from '../../domain/entities/short-url';

import { ShortCode } from '../../domain/value-objects/short-code';
import { DestinationUrl } from '../../domain/value-objects/destination-url';

import 
{ ShortUrlOrmEntity }
 from '../../infrastructure/persistence/entities/shortUrlEntity';

export class ShortUrlMapper {
  static toPersistence(
    domain: ShortUrl,
  ): ShortUrlOrmEntity {
    const entity = new ShortUrlOrmEntity();

    entity.id = domain.id;
    entity.shortCode = domain.getShortCode().value;
    entity.originalUrl = domain.getDestinationUrl().value;
    entity.ownerId = domain.ownerId;
    entity.status = domain.getStatus();
    entity.expiresAt = domain.getExpiresAt();
    entity.createdAt = domain.createdAt;

    return entity;
  }

  static toDomain(
    entity: ShortUrlOrmEntity,
  ): ShortUrl {
    return ShortUrl.reconstitute({
      id: entity.id,
      shortCode: ShortCode.create(entity.shortCode),
      destinationUrl: DestinationUrl.create(entity.originalUrl),
      ownerId: entity.ownerId,
      status: entity.status as ShortUrlStatus,
      expiresAt: entity.expiresAt,
      createdAt: entity.createdAt,
    });
  }
}