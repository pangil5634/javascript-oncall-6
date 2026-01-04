import { DAY_MAP, SPECIAL_DAYS } from '../Constants/schedule.js';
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
    return DAY_MAP.get(date);
  }

  /*

  */

  savePerson(dayList, month, weekdayPeople, weekendPeople) {
    // 1. 해당 월의 법정 공휴일 구하기
    const specialDays = SPECIAL_DAYS.get(month);

    let personIndexWeekDay = 0;
    let personIndexWeekEnd = 0;
    let keepName = '';
    let afterName = '';

    // 2. 각 객체마다 반복해서 인원 배치하기
    for (const day of dayList) {
      let saveName = '';
      const dayIndex = DAY_MAP.get(day.day);

      // 2-1. 평일 여부 구하기
      let isWeekday = true; // 평일

      if (dayIndex === 0 || dayIndex === 6) {
        isWeekday = false; // 주말 = 휴일
      }

      if (specialDays) {
        const isSpecial = specialDays.includes(day.date);
        if (isSpecial) {
          isWeekday = false; // 법정공휴일 = 휴일
          day.setIsSpecial(true);
        }
      }
      // 2-2. Keep된 사용자가 있을 경우, 해당 이름으로 저장
      if (keepName !== '') {
        day.setPerson(keepName);
        keepName = '';
        if (isWeekday) {
          if (personIndexWeekDay === weekdayPeople.length - 1) {
            personIndexWeekDay = 0;
          } else {
            personIndexWeekDay++;
          }
        } else {
          if (personIndexWeekEnd === weekendPeople.length - 1) {
            personIndexWeekEnd = 0;
          } else {
            personIndexWeekEnd++;
          }
        }
        // console.log(
        //   `${month}월 ${day.date}일 ${day.day}${isSpecial ? '(휴일)' : ''} ${
        //     day.person
        //   }`,
        // );
        continue;
      }

      // 2-3. Keep된 사용자가 없을 경우, 목록에서 추출해서 뽑기
      if (isWeekday) {
        saveName = weekdayPeople[personIndexWeekDay];
        if (personIndexWeekDay === weekdayPeople.length - 1) {
          personIndexWeekDay = 0;
        } else {
          personIndexWeekDay++;
        }
        afterName = weekdayPeople[personIndexWeekDay];
      } else {
        saveName = weekendPeople[personIndexWeekEnd];

        if (personIndexWeekEnd === weekendPeople.length - 1) {
          personIndexWeekEnd = 0;
        } else {
          personIndexWeekEnd++;
        }
        afterName = weekendPeople[personIndexWeekEnd];
      }

      if (day.date === '1') {
        day.setPerson(saveName);
        // console.log(
        //   `${month}월 ${day.date}일 ${day.day}${isSpecial ? '(휴일)' : ''} ${
        //     day.person
        //   }`,
        // );
        continue;
      }

      // 2-4. 현재 저장할 이름과 전 날 근무자 이름이 같은지 확인하기
      const beforeDay = dayList[Number(day.date) - 2];

      const beforeName = beforeDay.person;
      if (beforeName === saveName) {
        keepName = saveName;
        saveName = afterName;
      }

      day.setPerson(saveName);

      // console.log(
      //   `${month}월 ${day.date}일 ${day.day}${isSpecial ? '(휴일)' : ''} ${
      //     day.person
      //   }`,
      // );
    }
    return dayList;
  }
}
