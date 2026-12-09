// export class ShortCode {
//   private constructor(
//     public readonly value: string,
//   ) {}

//   static create(value: string): ShortCode {
//     const normalizedValue = value.trim();

//     if (!/^[a-zA-Z0-9]{6,12}$/.test(normalizedValue)) {
//       throw new Error('Short code must contain 6–12 alphanumeric characters');
//     }

//     return new ShortCode(normalizedValue);
//   }

//   equals(other: ShortCode): boolean {
//     return this.value === other.value;
//   }
// }





/**
 * Represents a short code used to identify a shortened URL.
 *
 * This is a Value Object: it represents a value rather than
 * an object with its own identity.
 *
 * Every ShortCode created through this class must satisfy
 * the validation rules defined below.
 */
export class ShortCode {

  /**
   * Private constructor prevents other classes from creating
   * a ShortCode directly using the `new` keyword.
   *
   * This forces callers to use the create() method, ensuring
   * that validation happens before a ShortCode is created.
   *
   * `public readonly value` means:
   * - value can be accessed from outside the class.
   * - value cannot be reassigned after construction.
   */
  private constructor(
    public readonly value: string,
  ) {}

  /**
   * Factory method for creating a ShortCode.
   *
   * A factory method is a method responsible for creating
   * an object while controlling how that object is constructed.
   *
   * @param value - The short code supplied for creation.
   * @returns A valid ShortCode object.
   * @throws Error if the short code does not satisfy the rules.
   */
  static create(value: string): ShortCode {

    // Remove whitespace from the beginning and end.
    // Example: "  aB92xK  " becomes "aB92xK".
    const normalizedValue = value.trim();

    /**
     * Validate the short code using a regular expression.
     *
     * ^             Start of the string
     * [a-zA-Z0-9]   Allow lowercase letters, uppercase letters
     *               and digits only
     * {6,12}        Require between 6 and 12 characters
     * $             End of the string
     *
     * Examples:
     * aB92xK       Valid
     * ABC123       Valid
     * abc          Invalid: fewer than 6 characters
     * abc123!      Invalid: contains a special character
     */
    if (!/^[a-zA-Z0-9]{6,12}$/.test(normalizedValue)) {
      throw new Error(
        'Short code must contain 6–12 alphanumeric characters',
      );
    }

    // Validation succeeded, so we can safely construct the object.
    return new ShortCode(normalizedValue);
  }

  /**
   * Checks whether another ShortCode has the same value.
   *
   * Value Objects are compared by their values rather than
   * by their object identities.
   *
   * @param other - Another ShortCode object to compare against.
   * @returns true if both objects contain the same short code.
   */
  equals(other: ShortCode): boolean {
    return this.value === other.value;
  }
}
