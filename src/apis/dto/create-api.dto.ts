import { IsInt, IsOptional, IsString, IsUrl, Min } from 'class-validator';

export class CreateApiDto {
    @IsString()
    name: string;

    @IsString()
    slug: string;

    @IsOptional()
    @IsUrl()
    targetUrl?: string;

    @IsOptional()
    @IsInt()
    @Min(1)
    defaultRateLimit?: number;

    @IsOptional()
    @IsInt()
    @Min(1)
    defaultWindowSec?: number;
}