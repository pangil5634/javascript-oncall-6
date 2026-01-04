import { Console } from '@woowacourse/mission-utils';
import { ERROR_MESSAGES } from '../Constants/error.js';
import { InputView } from '../View/InputView.js';
import { OutputView } from '../View/OutputView.js';

export class IOService {
  async readMonthAndDate() {
    let monthAndDate;
    do {
      // 1. 사용자로부터 입력 받기
      const originDateAndDay = await InputView.readMonthAndDate();

      // 2. 입력 받은 문자열 분리하기
      monthAndDate = this.separateString(originDateAndDay);

      // 3. 문자열 검증하기
    } while (this.validateDateAndDay(monthAndDate) === false);

    // 줄바꿈
    console.log();

    // 4. 반환하기
    return monthAndDate;
  }

  separateString(originString) {
    return originString.split(',').map((n) => n.trim());
  }

  validateDateAndDay(monthAndDate) {
    if (monthAndDate.length !== 2) {
      Console.print(ERROR_MESSAGES.NOT_RANGE_LENGTH);
      return false;
    }
    if (isNaN(monthAndDate[0])) {
      Console.print(ERROR_MESSAGES.IS_NOT_NUMBER);
      return false;
    }
    if ((monthAndDate[0] < 1) | (monthAndDate[0] > 12)) {
      Console.print(ERROR_MESSAGES.NOT_RANGE_MONTH);
      return false;
    }
    if (this.checkErrorDATE(monthAndDate[1])) {
      Console.print(ERROR_MESSAGES.NOT_RANGE_DAY);
      return false;
    }

    return true;
  }

  checkErrorDATE(date) {
    const DATES = ['일', '월', '화', '수', '목', '금', '토'];
    if (DATES.includes(date)) {
      return false;
    }
    return true;
  }

  /*

  */

  async readPeople() {
    let weekdayPeople;
    let weekendPeople;
    let validateResult;

    do {
      // 1. 평일 비상 근무 순번 닉네임 입력 받기
      weekdayPeople = await this.readWeekdayPeople();
      console.log();

      // 2. 휴일 비상 근무 순번 닉네임 입력 받기
      weekendPeople = await this.readWeekendPeople();
      if (weekendPeople !== false) console.log();

      // 3. 전체 인원 검증하기
      validateResult = this.validateAllPeople(weekdayPeople, weekendPeople);
    } while (weekendPeople === false || validateResult === false);

    return [weekdayPeople, weekendPeople];
  }

  async readWeekdayPeople() {
    let weekdayPeople;

    do {
      // 1. 사용자로부터 입력 받기
      const originWeekdayPeople = await InputView.readWeekdayPeople();

      // 2. 입력 받은 문자열 분리하기
      weekdayPeople = this.separateString(originWeekdayPeople);

      // 3. 문자열 검증하기
    } while (this.validatePeople(weekdayPeople) === false);

    return weekdayPeople;
  }

  validatePeople(people) {
    const peopleSet = new Set(people);
    if (peopleSet.size !== people.length) {
      Console.print(ERROR_MESSAGES.DUPLICATE_PEOPLE);
      return false;
    }

    for (const person of people) {
      if (person.length > 5) {
        Console.print(ERROR_MESSAGES.NOT_RANGE_NAME_LENGTH);
        return false;
      }
    }
  }

  async readWeekendPeople() {
    let weekendPeople;

    // 1. 사용자로부터 입력 받기
    const originWeekendPeople = await InputView.readWeekendPeople();

    // 2. 입력 받은 문자열 분리하기
    weekendPeople = this.separateString(originWeekendPeople);

    // 3. 문자열 검증하기
    if (this.validatePeople(weekendPeople) === false) return false;

    return weekendPeople;
  }

  validateAllPeople(weekdayPeople, weekendPeople) {
    const allPeopleArr = weekdayPeople.concat(weekendPeople);
    const allPeopleSet = new Set(allPeopleArr);
    if (allPeopleSet.size < 5) {
      Console.print(ERROR_MESSAGES.NOTICE_LESS_PEOPLE);
      return false;
    }
    if (allPeopleSet.size > 35) {
      Console.print(ERROR_MESSAGES.NOTICE_MORE_PEOPLE);
      return false;
    }
  }

  printResult(dayList, month) {
    OutputView.printResult(dayList, month);
  }
}
