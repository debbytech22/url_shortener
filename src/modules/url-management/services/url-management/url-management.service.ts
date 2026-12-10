
import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryFailedError } from 'typeorm';

import { randomBytes } from 'node:crypto';

import { CreateShortUrlDto } from '../../dto/createShortUrl.dto';

import {
  ShortUrlEntity,
  ShortUrlStatus,
} from '../../entities/shortUrl.entity';

@Injectable()
export class UrlManagementService {
  constructor(
    @InjectRepository(ShortUrlEntity)
    private readonly shortUrlRepository: Repository<ShortUrlEntity>,
  ) {}

  /**
   * Creates a shortened URL and saves it to PostgreSQL.
   *
   * @param dto - The original URL and optional expiration date.
   * @param ownerId - UUID of the user creating the shortened URL.
   */
  async createShortUrl(
    dto: CreateShortUrlDto,
    ownerId: string,
  ): Promise<ShortUrlEntity> {

    // Convert the optional expiration date string into a Date object.
    const expiresAt = dto.expiresAt
      ? new Date(dto.expiresAt)
      : null;

    // A shortened URL must not expire in the past.
    if (expiresAt && expiresAt.getTime() <= Date.now()) {
      throw new BadRequestException(
        'Expiration date must be in the future.',
      );
    }

    // Try up to five times in case a generated code already exists.
    for (let attempt = 1; attempt <= 5; attempt++) {

      // Generate a 12-character hexadecimal short code.
      const shortCode = this.generateShortCode();

      // Create an entity instance containing the database values.
      const shortUrl = this.shortUrlRepository.create({
        shortCode,
        originalUrl: dto.originalUrl,
        ownerId,
        status: ShortUrlStatus.ACTIVE,
        expiresAt,
      });

      try {
        // Save the entity to PostgreSQL.
        // TypeORM returns the saved record, including generated fields.
        return await this.shortUrlRepository.save(shortUrl);

      } catch (error) {

        // Retry only when PostgreSQL reports a unique constraint violation.
        if (!this.isUniqueConstraintViolation(error)) {
          throw error;
        }
      }
    }

    // All five attempts generated codes that conflicted with existing records.
    throw new ConflictException(
      'Could not generate a unique short code. Please try again.',
    );
  }

  /**
   * Generates a cryptographically random 12-character code.
   *
   * Six random bytes produce twelve hexadecimal characters.
   */
  private generateShortCode(): string {
    return randomBytes(6).toString('hex');
  }

  /**
   * Checks whether PostgreSQL reported a unique constraint violation.
   *
   * PostgreSQL error code 23505 means unique_violation.
   */
  private isUniqueConstraintViolation(error: unknown): boolean {
    if (!(error instanceof QueryFailedError)) {
      return false;
    }

    const driverError = error.driverError as {
      code?: string;
    };

    return driverError.code === '23505';
  }
}
