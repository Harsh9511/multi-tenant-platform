import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';
import { AuthModule } from './auth/auth.module';
import { ApiModule } from './apis/api.module';
import { KeysModule } from './keys/keys.module';
import { GatewayModule } from './gateway/gateway.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { RateLimitModule } from './rate-limit/rate-limit.module';
import { UsageModule } from './usage/usage.module';
import { Company } from './schema/company.schema';
import { User } from './schema/user.schema';
import { ApiEntity } from './schema/api.schema';
import { ApiKey } from './schema/api-key.schema';
import { UsageLog } from './schema/usage-log.schema';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        url: configService.get('DATABASE_URL'),
        entities: [Company, User, ApiEntity, ApiKey, UsageLog],
        synchronize: true,
      }),
    }),
    AuthModule,
    ApiModule,
    KeysModule,
    GatewayModule,
    AnalyticsModule,
    RateLimitModule,
    UsageModule,
  ],
})
export class AppModule {}
