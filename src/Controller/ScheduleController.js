import { IOService } from '../Service/IOService.js';

export class ScheduleController {
  #ioService;

  constructor() {
    this.#ioService = new IOService();
  }
  async readInputs() {
    await this.#ioService.readMonthAndDate();
  }
}
