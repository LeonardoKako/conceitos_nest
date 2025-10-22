import { Module } from '@nestjs/common';
import { ConceitosManualController } from './concepts.controller';

@Module({
  controllers: [ConceitosManualController],
})
export class ConceitosManualModule {}
