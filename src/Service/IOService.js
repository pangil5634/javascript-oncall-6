import { ERROR_MESSAGES } from '../Constants/error.js';
import { InputView } from '../View/InputView.js';

export class IOService {
  async readDateAndDay() {
    // 1. 사용자로부터 입력 받기
    const originDateAndDay = await InputView.readDateAndDay();

    // 2. 입력 받은 문자열 분리하기
    const dateAndDay = this.separateString(originDateAndDay);

    // 3. 문자열 검증하기
    this.validateDateAndDay(dateAndDay);

    // 4. 반환하기
    return dateAndDay;
  }

  separateString(originString) {
    return originString.split(',').map((n) => n.trim());
  }

  validateDateAndDay(dateAndDay) {
    if (dateAndDay.length !== 2) {
      throw new Error(ERROR_MESSAGES.NOT_RANGE_LENGTH);
    }
    if (isNaN(dateAndDay[0])) {
      throw new Error(ERROR_MESSAGES.IS_NOT_NUMBER);
    }
    if ((dateAndDay[0] < 1) | (dateAndDay[0] > 12)) {
      throw new Error(ERROR_MESSAGES.NOT_RANGE_MONTH);
    }
    if (this.checkErrorDay(dateAndDay[1])) {
      throw new Error(ERROR_MESSAGES.NOT_RANGE_DAY);
    }
  }

  checkErrorDay(day) {
    const DAY = ['일', '월', '화', '수', '목', '금', '토'];
    if (DAY.includes(day)) {
      return false;
    }
    return true;
  }
}
