import { IOService } from '../Service/IOService.js';

export class ScheduleController {
  #ioService;

  constructor() {
    this.#ioService = new IOService();
  }
  async readInputs() {
    const monthAndDate = await this.#ioService.readMonthAndDate();
    console.log();
    const weekdayPeople = await this.#ioService.readWeekdayPeople();
    console.log();
  }
}
