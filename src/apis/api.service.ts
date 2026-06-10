import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ApiEntity } from '../schema/api.schema';
import { CreateApiDto } from './dto/create-api.dto';

@Injectable()
export class ApiService {
    constructor(
        @InjectRepository(ApiEntity)
        private readonly apiRepo: Repository<ApiEntity>,
    ) {}

    async create(companyId: string, dto: CreateApiDto) {
        const exists = await this.apiRepo.findOne({ where: { companyId, slug: dto.slug } });

        if (exists) {
            throw new ConflictException('API slug already exists for this company');
        }
        
        return this.apiRepo.save(
            this.apiRepo.create({
                companyId,
                name: dto.name,
                slug: dto.slug,
                targetUrl: dto.targetUrl,
                defaultRateLimit: dto.defaultRateLimit,
                defaultWindowSec: dto.defaultWindowSec,
            }),
        );
    }

    findAll(companyId: string) {
        return this.apiRepo.find({ where: { companyId } });
    }

    findBySlug(companyId: string, slug: string) {
        return this.apiRepo.findOne({ where: { companyId, slug } });
    }
}
