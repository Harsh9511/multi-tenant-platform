import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { KeysController } from './keys.controller';
import { KeysService } from './keys.service';
import { ApiKey } from '../schema/api-key.schema';
import { ApiEntity } from '../schema/api.schema';

@Module({
  imports: [TypeOrmModule.forFeature([ApiKey, ApiEntity])],
  controllers: [KeysController],
  providers: [KeysService],
  exports: [KeysService],
})
export class KeysModule {}
