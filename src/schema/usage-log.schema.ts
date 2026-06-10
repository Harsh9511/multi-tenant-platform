import { Column, Entity, ManyToOne, Index, CreateDateColumn, PrimaryGeneratedColumn } from 'typeorm';

@Entity('usage_logs')
@Index(['companyId', 'createdAt'])
@Index(['apiId', 'createdAt'])
export class UsageLog {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    companyId: string;

    @Column()
    apiId: string;

    @Column()
    apiKeyId: string;

    @Column()
    statusCode: number;

    @Column({ type: 'int' })
    latencyMs: number;

    @Column({ nullable: true })
    method: string;

    @Column({ nullable: true })
    path: string;

    @CreateDateColumn()
    createdAt: Date;
}