
import { Injectable } from '@nestjs/common';
import { randomBytes } from 'node:crypto';

/**
 * Generates cryptographically random Base62 short codes.
 *
 * Base62 uses:
 * 0-9, A-Z and a-z.
 */
@Injectable()
export class ShortCodeGeneratorService {
  private readonly alphabet =
    '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

  /**
   * Generates a random short code.
   *
   * @param length - Number of characters in the generated code.
   */
  generate(length = 8): string {
    if (!Number.isInteger(length) || length < 1 || length > 64) {
      throw new Error('Short-code length must be between 1 and 64.');
    }

    const bytes = randomBytes(length);
    let shortCode = '';

    for (const byte of bytes) {
      // Reject values outside the evenly divisible range.
      // This avoids modulo bias when mapping bytes to 62 characters.
      if (byte >= 248) {
        continue;
      }

      const index = byte % this.alphabet.length;
      shortCode += this.alphabet[index];

      if (shortCode.length === length) {
        break;
      }
    }

    // Generate additional random bytes if some were rejected.
    if (shortCode.length < length) {
      return shortCode + this.generate(length - shortCode.length);
    }

    return shortCode;
  }
}
