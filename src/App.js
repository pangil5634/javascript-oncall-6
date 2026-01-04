import { ScheduleController } from './Controller/ScheduleController.js';

class App {
  async run() {
    const scheduleController = new ScheduleController();
    try {
      await scheduleController.readInputs();
    } catch (error) {}
  }
}

export default App;
