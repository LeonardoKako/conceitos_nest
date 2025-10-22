import { Module } from '@nestjs/common';
import { ConceitosManualController } from './concepts.controller';
import { ConceitosManualService } from './concepts.service';

@Module({
  controllers: [ConceitosManualController],
  providers: [ConceitosManualService],
})
export class ConceitosManualModule {}
