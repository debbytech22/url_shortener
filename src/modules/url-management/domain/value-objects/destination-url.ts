export class DestinationUrl {
  private constructor(
    public readonly value: string,
  ) {}

  static create(value: string): DestinationUrl {
    let parsedUrl: URL;

    try {
      parsedUrl = new URL(value);
    } catch {
      throw new Error('Invalid destination URL');
    }

    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      throw new Error('Only HTTP and HTTPS URLs are allowed');
    }

    return new DestinationUrl(parsedUrl.toString());
  }

  equals(other: DestinationUrl): boolean {
    return this.value === other.value;
  }
}