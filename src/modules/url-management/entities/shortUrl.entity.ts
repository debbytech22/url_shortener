
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

/**
 * Represents the possible states of a shortened URL.
 *
 * ACTIVE: The shortened URL is enabled.
 * DISABLED: The owner or administrator has disabled it.
 */
export enum ShortUrlStatus {
  ACTIVE = 'ACTIVE',
  DISABLED = 'DISABLED',
}

/**
 * Represents a shortened URL in the database.
 *
 * TypeORM uses this class to map our TypeScript properties
 * to columns in the PostgreSQL short_urls table.
 */
@Entity({ name: 'short_urls' })
export class ShortUrlEntity {

  /**
   * Unique identifier for each shortened URL.
   *
   * PostgreSQL generates this UUID automatically.
   */
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /**
   * The unique code used in the shortened URL.
   *
   * Example: aB92xK
   *
   * The unique constraint prevents two records from
   * having the same short code.
   */
  @Index({ unique: true })
  @Column({
    name: 'short_code',
    type: 'varchar',
    length: 12,
  })
  shortCode: string;

  /**
   * The original destination URL.
   *
   * Example: https://example.com/products/phone
   */
  @Column({
    name: 'original_url',
    type: 'text',
  })
  originalUrl: string;

  /**
   * Identifies the user who created this shortened URL.
   *
   * We will connect this to our authentication module later.
   */
  @Column({
    name: 'owner_id',
    type: 'uuid',
  })
  ownerId: string;

  /**
   * Indicates whether the shortened URL is enabled.
   *
   * New records are ACTIVE by default.
   */
  @Column({
    type: 'enum',
    enum: ShortUrlStatus,
    default: ShortUrlStatus.ACTIVE,
  })
  status: ShortUrlStatus;

  /**
   * Optional expiration date.
   *
   * null means the shortened URL has no scheduled expiration.
   */
  @Column({
    name: 'expires_at',
    type: 'timestamptz',
    nullable: true,
  })
  expiresAt: Date | null;

  /**
   * Automatically records when the database row is created.
   */
  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
  })
  createdAt: Date;

  /**
   * Automatically updates whenever the database row changes.
   */
  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamptz',
  })
  updatedAt: Date;
}
