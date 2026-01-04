import { IOService } from '../Service/IOService.js';
import { ScheduleService } from '../Service/ScheduleService.js';

export class ScheduleController {
  #ioService;
  #scheduleService;
  #dayList;

  constructor() {
    this.#ioService = new IOService();
    this.#scheduleService = new ScheduleService();
  }
  async readInputs() {
    const monthAndDate = await this.#ioService.readMonthAndDate();

    const [weekdayPeople, weekendPeople] = await this.#ioService.readPeople();

    this.#dayList = this.#scheduleService.createDays(monthAndDate);

    this.#dayList = this.#scheduleService.savePerson(
      this.#dayList,
      monthAndDate[0],
      weekdayPeople,
      weekendPeople,
    );
    this.#ioService.printResult(this.#dayList, monthAndDate[0]);
  }
}
