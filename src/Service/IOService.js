import { InputView } from '../View/InputView.js';

export class IOService {
  async readDateAndDay() {
    const originDateAndDay = await InputView.readDateAndDay();
  }
}
