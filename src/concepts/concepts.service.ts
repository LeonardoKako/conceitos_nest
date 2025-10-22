import { Injectable } from '@nestjs/common';

@Injectable()
export class ConceitosManualService {
  solveHome() {
    return 'Home do conceitos manual';
  }
}
