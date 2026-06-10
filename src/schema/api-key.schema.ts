import { Column, Entity, ManyToOne, Index, CreateDateColumn, PrimaryGeneratedColumn } from 'typeorm';
import { Company } from './company.schema';
import { ApiEntity } from './api.schema';

@Entity('api_keys')
@Index(['hashedKey'], {unique: true})
export class ApiKey {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    companyId: string;

    @ManyToOne(() => Company)
    company: Company;

    @Column()
    hashedKey: string;

    @Column()
    apiId: string;

    @ManyToOne(() => ApiEntity)
    api: ApiEntity;

    @Column()
    name: string;

    @Column({ default: true })
    isActive: boolean;

    @Column({ type: 'int', nullable: true })
    rateLimitOverride: number | null;

    @Column({ type: 'int', nullable: true })
    windowSecOverride: number | null;

    @CreateDateColumn()
    createdAt: Date;
}