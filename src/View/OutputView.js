import { Console } from '@woowacourse/mission-utils';

export class OutputView {
  static printResult(dayList, month) {
    for (const day of dayList)
      Console.print(
        `${month}월 ${day.date}일 ${day.day}${day.isSpecial ? '(휴일)' : ''} ${
          day.person
        }`,
      );
  }
}
