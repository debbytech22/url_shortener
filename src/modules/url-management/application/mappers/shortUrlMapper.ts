
/*
|--------------------------------------------------------------------------
| IMPORTS
|--------------------------------------------------------------------------
*/

// Import the ShortUrl domain entity.
// This represents a shortened URL from the business perspective.
import {
  ShortUrl,
  ShortUrlStatus,
} from '../../domain/entities/short-url';

// Import the ShortCode value object.
// It represents and validates the short code, e.g. "aB92xK".
import { ShortCode } from '../../domain/value-objects/short-code';

// Import the DestinationUrl value object.
// It represents and validates the original URL that users will be
// redirected to, e.g. "https://example.com/products/phone".
import { DestinationUrl } from '../../domain/value-objects/destination-url';

// Import the TypeORM entity.
// This class represents how a shortened URL is stored in PostgreSQL.
import { ShortUrlOrmEntity } from '../../infrastructure/persistence/entities/shortUrlEntity';


/*
|--------------------------------------------------------------------------
| SHORT URL MAPPER
|--------------------------------------------------------------------------
|
| A mapper converts data from one representation to another.
|
| In this case, it converts:
|
| 1. ShortUrl (domain object) -> ShortUrlOrmEntity (database object)
| 2. ShortUrlOrmEntity (database object) -> ShortUrl (domain object)
|
| This prevents our domain model from depending directly on TypeORM.
|
*/

export class ShortUrlMapper {

  /*
  |--------------------------------------------------------------------------
  | toPersistence()
  |--------------------------------------------------------------------------
  |
  | PURPOSE:
  | Convert a ShortUrl domain object into a ShortUrlOrmEntity.
  |
  | WHEN IS IT USED?
  | When we want to save a ShortUrl object in PostgreSQL.
  |
  | PARAMETER:
  | domain - The ShortUrl object containing our business data.
  |
  | RETURN VALUE:
  | A ShortUrlOrmEntity that TypeORM can persist in the database.
  |
  */

  static toPersistence(
    domain: ShortUrl,
  ): ShortUrlOrmEntity {

    // Create an empty instance of the TypeORM entity.
    // We will populate its properties using the domain object's values.
    const entity = new ShortUrlOrmEntity();

    // Copy the unique identifier from the domain object.
    entity.id = domain.id;

    // Extract the actual string value from the ShortCode value object.
    // Example: ShortCode('aB92xK') becomes 'aB92xK'.
    entity.shortCode = domain.getShortCode().value;

    // Extract the actual URL string from the DestinationUrl value object.
    entity.originalUrl = domain.getDestinationUrl().value;

    // Copy the ID of the user who owns this shortened URL.
    entity.ownerId = domain.ownerId;

    // Copy the current status, e.g. ACTIVE or DISABLED.
    entity.status = domain.getStatus();

    // Copy the expiration date.
    // This may be null if the URL does not expire.
    entity.expiresAt = domain.getExpiresAt();

    // Copy the date the shortened URL was originally created.
    entity.createdAt = domain.createdAt;

    // Return the populated TypeORM entity.
    // The repository can now pass it to TypeORM for database storage.
    return entity;
  }


  /*
  |--------------------------------------------------------------------------
  | toDomain()
  |--------------------------------------------------------------------------
  |
  | PURPOSE:
  | Convert a ShortUrlOrmEntity into a ShortUrl domain object.
  |
  | WHEN IS IT USED?
  | When we retrieve a shortened URL from PostgreSQL and want to
  | work with it using our domain model and business rules.
  |
  | PARAMETER:
  | entity - The database representation returned by TypeORM.
  |
  | RETURN VALUE:
  | A ShortUrl domain object.
  |
  */

  static toDomain(
    entity: ShortUrlOrmEntity,
  ): ShortUrl {

    // Reconstruct a ShortUrl domain object using the information
    // retrieved from the database.
    //
    // We use reconstitute() rather than create() because this URL
    // already exists. We want to restore its existing state instead
    // of treating it as a newly created URL.
    return ShortUrl.reconstitute({

      // Restore the original identifier.
      id: entity.id,

      // Convert the database string back into a ShortCode value object.
      // ShortCode.create() also validates the stored value.
      shortCode: ShortCode.create(entity.shortCode),

      // Convert the database URL string back into a DestinationUrl
      // value object.
      destinationUrl: DestinationUrl.create(entity.originalUrl),

      // Restore the owner of the shortened URL.
      ownerId: entity.ownerId,

      // Restore the URL status.
      //
      // The "as ShortUrlStatus" is a TypeScript type assertion.
      // It tells TypeScript to treat this string as a ShortUrlStatus.
      // It does NOT validate the value at runtime.
      status: entity.status as ShortUrlStatus,

      // Restore the expiration date.
      expiresAt: entity.expiresAt,

      // Restore the original creation date.
      createdAt: entity.createdAt,
    });
  }
}
