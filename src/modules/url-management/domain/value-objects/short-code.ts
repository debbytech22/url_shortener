export class ShortCode {
  private constructor(
    public readonly value: string,
  ) {}

  static create(value: string): ShortCode {
    const normalizedValue = value.trim();

    if (!/^[a-zA-Z0-9]{6,12}$/.test(normalizedValue)) {
      throw new Error('Short code must contain 6–12 alphanumeric characters');
    }

    return new ShortCode(normalizedValue);
  }

  equals(other: ShortCode): boolean {
    return this.value === other.value;
  }
}