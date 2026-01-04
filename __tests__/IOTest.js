import { ERROR_MESSAGES } from "../src/Constants/error";
import { IOService } from "../src/Service/IOService";

describe("[1] IO Test - 월, 시작요일", () => {
  describe("정상 입력", () => {
    test("1. 월, 시작요일의 정상 입력", () => {
      const inputString = '5,월';
      const ioService = new IOService();
      const result = ioService.separateString(inputString);
      expect(result).toEqual(['5', '월']);
    })
  })

  // describe("비정상 입력", () => {
  //   test("월, 시작요일 2개를 입력하지 않은 경우", () => {
  //     const inputString = ["5"];
  //     const ioService = new IOService();
  //     expect(() => ioService.validateDateAndDay(inputString)).toThrow(ERROR_MESSAGES.NOT_RANGE_LENGTH);
  //   })
  //   test("숫자가 아닌 월을 입력했을 경우", () => {
  //     const inputString = ["월", "월"];
  //     const ioService = new IOService();
  //     expect(() => ioService.validateDateAndDay(inputString)).toThrow(ERROR_MESSAGES.IS_NOT_NUMBER);
  //   })
  //   test("1~12를 벗어난 월을 입력했을 경우", () => {
  //     const inputString = ["13","월"];
  //     const ioService = new IOService();
  //     expect(() => ioService.validateDateAndDay(inputString)).toThrow(ERROR_MESSAGES.NOT_RANGE_MONTH);
  //   })
  //   test("일~토를 벗어난 시작요일을 입력했을 경우", () => {
  //     const inputString = ["12", "킴"];
  //     const ioService = new IOService();
  //     expect(() => ioService.validateDateAndDay(inputString)).toThrow(ERROR_MESSAGES.NOT_RANGE_DAY);
  //   })
    
  // })
})