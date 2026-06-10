import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateKeyDto {
    @IsString()
    apiId: string;

    @IsString()
    name: string;

    @IsOptional()
    @IsInt()
    @Min(1)
    rateLimitOverride?: number;

    @IsOptional()
    @IsInt()
    @Min(1)
    windowSecOverride?: number;
}