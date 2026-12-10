
import {
  IsDateString,
  IsOptional,
  IsUrl,
} from 'class-validator';

/**
 * Defines the data required to create a shortened URL.
 *
 * A client sends this data in the body of an HTTP POST request.
 */
export class CreateShortUrlDto {
  /**
   * The original URL that the user wants to shorten.
   *
   * IsUrl checks that the supplied value is a valid URL.
   */
  @IsUrl({
    require_protocol: true,
  })
  originalUrl: string;

  /**
   * Optional expiration date for the shortened URL.
   *
   * IsDateString validates that the value is a valid date string.
   * If omitted, the shortened URL will not have an expiration date.
   */
  @IsOptional()
  @IsDateString()
  expiresAt?: string;
}
