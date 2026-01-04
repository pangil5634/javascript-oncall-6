import { Day } from '../Model/Day.js';

export class ScheduleService {
  createDays(monthAndDate) {
    // 1. 인자값들 분리하기
    const month = monthAndDate[0];
    const date = monthAndDate[1];

    // 2. 해당 월의 총 요일 수 구하기
    const dayCount = this.getDayCount(month);

    // 3. 총 요일수 만큼, 시작 요일로부터 반복해서 Day 객체 생성하기.
    const dayList = this.createDayList(dayCount, date);

    return dayList;
  }

  getDayCount(month) {
    const DAY31 = ['1', '3', '5', '7', '8', '10', '12'];
    const DAY28 = '2';
    const DAY30 = ['4', '6', '9', '11'];

    if (DAY31.includes(month)) {
      return 31;
    } else if (DAY30.includes(month)) {
      return 30;
    } else if (month === DAY28) {
      return 28;
    }
  }

  createDayList(dayCount, date) {
    let dayList = [];

    let dateIndex = this.getDateIndex(date);

    const DAY = ['일', '월', '화', '수', '목', '금', '토'];

    for (let i = 1; i <= dayCount; i++) {
      const day = new Day(i, DAY[dateIndex]);
      if (dateIndex === 6) {
        dateIndex = 0;
      } else {
        dateIndex++;
      }

      dayList.push(day);
    }

    return dayList;
  }

  getDateIndex(date) {
    let dayMap = new Map([
      ['일', 0],
      ['월', 1],
      ['화', 2],
      ['수', 3],
      ['목', 4],
      ['금', 5],
      ['토', 6],
    ]);
    return dayMap.get(date);
  }
}
