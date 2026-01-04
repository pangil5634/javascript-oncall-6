import { ScheduleService } from "../src/Service/ScheduleService";

describe("ScheduleService Test", () => {
  describe("getDayCount", () => {
    test("월을 주면 일의 수를 반환한다 - 1", () => {
      const scheduleService = new ScheduleService();
      const result = scheduleService.getDayCount('1');
      expect(result).toEqual(31);
    })

    test("월을 주면 일의 수를 반환한다 - 2", () => {
      const scheduleService = new ScheduleService();
      const result = scheduleService.getDayCount('2');
      expect(result).toEqual(28);
    })

    test("월을 주면 일의 수를 반환한다 - 3", () => {
      const scheduleService = new ScheduleService();
      const result = scheduleService.getDayCount('4');
      expect(result).toEqual(30);
    })
  })
  
});