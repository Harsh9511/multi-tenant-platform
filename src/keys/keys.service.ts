import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { createHash, randomBytes } from 'crypto';
import { ApiKey } from '../schema/api-key.schema';
import { CreateKeyDto } from './dto/create-key.dto';
import { ApiEntity } from '../schema/api.schema';

@Injectable()
export class KeysService {
  constructor(
    @InjectRepository(ApiKey)
    private readonly keyRepo: Repository<ApiKey>,
    @InjectRepository(ApiEntity)
    private readonly apiRepo: Repository<ApiEntity>,
  ) {}

  // Create an API key and store only the hash in DB.
  async create(companyId: string, dto: CreateKeyDto) {
    const api = await this.apiRepo.findOne({ where: { id: dto.apiId, companyId } });
    if (!api) throw new NotFoundException('API not found');

    const rawKey = `pk_${randomBytes(24).toString('hex')}`;
    const hashedKey = createHash('sha256').update(rawKey).digest('hex');

    const saved = await this.keyRepo.save(
      this.keyRepo.create({
        companyId,
        apiId: dto.apiId,
        name: dto.name,
        hashedKey,
        rateLimitOverride: dto.rateLimitOverride ?? null,
        windowSecOverride: dto.windowSecOverride ?? null,
      }),
    );

    return {
      id: saved.id,
      apiId: saved.apiId,
      name: saved.name,
      key: rawKey,
    };
  }

  // Find a key by raw key value.
  async findByRawKey(rawKey: string) {
    const hashedKey = createHash('sha256').update(rawKey).digest('hex');
    return this.keyRepo.findOne({ where: { hashedKey, isActive: true } });
  }

  // List all keys for a tenant.
  findAll(companyId: string) {
    return this.keyRepo.find({ where: { companyId } });
  }

  // Revoke a key without deleting history.
  async revoke(companyId: string, id: string) {
    const key = await this.keyRepo.findOne({ where: { id, companyId } });
    if (!key) throw new NotFoundException('Key not found');

    key.isActive = false;
    return this.keyRepo.save(key);
  }
}
