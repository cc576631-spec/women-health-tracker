import cron from 'node-cron';
import { scheduleReminders } from '../services/notificationService.js';

export function startReminderJob(): void {
  cron.schedule('0 8 * * *', async () => {
    try {
      await scheduleReminders();
    } catch (err) {
      console.error('Reminder job failed:', err);
    }
  });
}
