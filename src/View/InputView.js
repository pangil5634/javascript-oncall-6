import { Console } from '@woowacourse/mission-utils';
import { INPUT_MESSAGES } from '../Constants/input.js';

export class InputView {
  static readDateAndDay() {
    return Console.readLineAsync(INPUT_MESSAGES.DATE_DAY);
  }
}
