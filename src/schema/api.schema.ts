import { Column, CreateDateColumn, Index, ManyToOne, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Company } from './company.schema';

@Entity('apis')
@Index(['companyId', 'slug'], { unique: true })
export class ApiEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    companyId: string;

    @Column()
    name: string;

    @ManyToOne(() => Company)
    company: Company;

    @Column()
    slug: string;

    @Column({ nullable: true })
    targetUrl: string;

    @Column({ default: 100 })
    defaultRateLimit: number;

    @Column({ default: 60 })
    defaultWindowSec: number;

    @CreateDateColumn()
    createdAt: Date;
}