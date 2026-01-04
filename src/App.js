import { ScheduleController } from './Controller/ScheduleController.js';

class App {
  async run() {
    const scheduleController = new ScheduleController();

    await scheduleController.readInputs();
  }
}

export default App;
