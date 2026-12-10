
import {
  BadRequestException,
  Body,
  Controller,
  Headers,
  Post,
} from '@nestjs/common';

import { CreateShortUrlDto } 
from '../../dto/createShortUrl.dto';

import { UrlManagementService } 
from '../../services/urlManagement/urlManagement.service';

/**
 * Handles HTTP requests related to URL management.
 *
 * The route prefix is /urls.
 */
@Controller('urls')
export class UrlManagementController {
  constructor(
    private readonly urlManagementService: UrlManagementService,
  ) {}

  /**
   * Creates a shortened URL.
   *
   * POST /urls
   *
   * @param dto - Request body containing the original URL.
   * @param ownerId - Temporary development identity supplied in a header.
   */
  @Post()
  async createShortUrl(
    @Body() dto: CreateShortUrlDto,
    @Headers('x-owner-id') ownerId?: string,
  ) {
    // Require an owner ID while authentication is not yet implemented.
    if (!ownerId) {
      throw new BadRequestException(
        'The x-owner-id header is required during development.',
      );
    }

    // Delegate URL creation to the service.
    return this.urlManagementService.createShortUrl(dto, ownerId);
  }
}
