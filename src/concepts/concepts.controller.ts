import { Controller, Get } from '@nestjs/common';
import { ConceitosManualService } from './concepts.service';

@Controller('conceitos-manual')
export class ConceitosManualController {
  constructor(private readonly conceptsService: ConceitosManualService) {}
  @Get()
  home(): string {
    return 'conceitos-manual';
  }

  @Get('/home')
  solveHome() {
    return this.conceptsService.solveHome();
  }
}
