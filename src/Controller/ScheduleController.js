import { IOService } from '../Service/IOService.js';

export class ScheduleController {
  #ioService;

  constructor() {
    this.#ioService = new IOService();
  }
  async readInputs() {
    const monthAndDate = await this.#ioService.readMonthAndDate();

    const [weekdayPeople, weekendPeople] = await this.#ioService.readPeople();
  }
}
