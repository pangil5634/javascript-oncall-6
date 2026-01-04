import { ERROR_MESSAGES } from '../Constants/error.js';
import { InputView } from '../View/InputView.js';

export class IOService {
  async readMonthAndDate() {
    // 1. 사용자로부터 입력 받기
    const originDateAndDay = await InputView.readMonthAndDate();

    // 2. 입력 받은 문자열 분리하기
    const monthAndDate = this.separateString(originDateAndDay);

    // 3. 문자열 검증하기
    this.validateDateAndDay(monthAndDate);

    // 4. 반환하기
    return monthAndDate;
  }

  separateString(originString) {
    return originString.split(',').map((n) => n.trim());
  }

  validateDateAndDay(monthAndDate) {
    if (monthAndDate.length !== 2) {
      throw new Error(ERROR_MESSAGES.NOT_RANGE_LENGTH);
    }
    if (isNaN(monthAndDate[0])) {
      throw new Error(ERROR_MESSAGES.IS_NOT_NUMBER);
    }
    if ((monthAndDate[0] < 1) | (monthAndDate[0] > 12)) {
      throw new Error(ERROR_MESSAGES.NOT_RANGE_MONTH);
    }
    if (this.checkErrorDATE(monthAndDate[1])) {
      throw new Error(ERROR_MESSAGES.NOT_RANGE_DAY);
    }
  }

  checkErrorDATE(date) {
    const DATES = ['일', '월', '화', '수', '목', '금', '토'];
    if (DATES.includes(date)) {
      return false;
    }
    return true;
  }
}
