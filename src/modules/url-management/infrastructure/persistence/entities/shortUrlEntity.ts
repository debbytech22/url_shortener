import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class ShortUrlOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({
    name: 'short_code',
    type: 'varchar',
    length: 12,
    unique: true,
  })
  shortCode: string;

  @Column({
    name: 'original_url',
    type: 'text',
  })
  originalUrl: string;

  @Column({
    name: 'owner_id',
    type: 'uuid',
  })
  ownerId: string;

  @Column({
    type: 'varchar',
    length: 20,
  })
  status: string;

  @Column({
    name: 'expires_at',
    type: 'timestamptz',
    nullable: true,
  })
  expiresAt: Date | null;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamptz',
  })
  updatedAt: Date;
}