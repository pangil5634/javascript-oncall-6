import { Console } from '@woowacourse/mission-utils';
import { INPUT_MESSAGES } from '../Constants/input.js';

export class InputView {
  static readMonthAndDate() {
    return Console.readLineAsync(INPUT_MESSAGES.MONTH_DATE);
  }

  static readWeekdayPeople() {
    return Console.readLineAsync(INPUT_MESSAGES.WEEKDAY_PEOPLE);
  }

  static readWeekendPeople() {
    return Console.readLineAsync(INPUT_MESSAGES.WEEKEND_PEOPLE);
  }
}
