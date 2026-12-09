import { DestinationUrl } from '../value-objects/destination-url';
import { ShortCode } from '../value-objects/short-code';

export enum ShortUrlStatus {
  ACTIVE = 'ACTIVE',
  DISABLED = 'DISABLED',
}

interface CreateShortUrlProps {
  id: string;
  shortCode: ShortCode;
  destinationUrl: DestinationUrl;
  ownerId: string;
  expiresAt: Date | null;
}

export class ShortUrl {
  private constructor(
    public readonly id: string,
    private shortCode: ShortCode,
    private destinationUrl: DestinationUrl,
    public readonly ownerId: string,
    private status: ShortUrlStatus,
    private expiresAt: Date | null,
    public readonly createdAt: Date,
  ) {}

  static create(props: CreateShortUrlProps): ShortUrl {
    if (
      props.expiresAt &&
      props.expiresAt.getTime() <= Date.now()
    ) {
      throw new Error('Expiration date must be in the future');
    }

    return new ShortUrl(
      props.id,
      props.shortCode,
      props.destinationUrl,
      props.ownerId,
      ShortUrlStatus.ACTIVE,
      props.expiresAt,
      new Date(),
    );
  }

  static reconstitute(
    props: {
      id: string;
      shortCode: ShortCode;
      destinationUrl: DestinationUrl;
      ownerId: string;
      status: ShortUrlStatus;
      expiresAt: Date | null;
      createdAt: Date;
    },
  ): ShortUrl {
    return new ShortUrl(
      props.id,
      props.shortCode,
      props.destinationUrl,
      props.ownerId,
      props.status,
      props.expiresAt,
      props.createdAt,
    );
  }

  disable(): void {
    if (this.status === ShortUrlStatus.DISABLED) {
      throw new Error('Short URL is already disabled');
    }

    this.status = ShortUrlStatus.DISABLED;
  }

  changeDestination(newDestination: DestinationUrl): void {
    if (this.status !== ShortUrlStatus.ACTIVE) {
      throw new Error('Cannot update a disabled URL');
    }

    this.destinationUrl = newDestination;
  }

  canRedirect(now: Date = new Date()): boolean {
    if (this.status !== ShortUrlStatus.ACTIVE) {
      return false;
    }

    if (this.expiresAt && this.expiresAt <= now) {
      return false;
    }

    return true;
  }

  getShortCode(): ShortCode {
    return this.shortCode;
  }

  getDestinationUrl(): DestinationUrl {
    return this.destinationUrl;
  }

  getStatus(): ShortUrlStatus {
    return this.status;
  }

  getExpiresAt(): Date | null {
    return this.expiresAt;
  }
}