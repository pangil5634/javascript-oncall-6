import { InputView } from '../View/InputView.js';

export class IOService {
  async readDateAndDay() {
    // 1. 사용자로부터 입력 받기
    const originDateAndDay = await InputView.readDateAndDay();

    // 2. 입력 받은 문자열 분리하기
    const dateAndDay = this.separateString(originDateAndDay);
  }

  separateString(originString) {
    return originString.split(',').map((n) => n.trim());
  }
}
