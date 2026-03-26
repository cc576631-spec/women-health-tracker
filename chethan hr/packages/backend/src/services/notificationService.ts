import nodemailer from 'nodemailer';
import { User } from '../models/User.js';
import { Cycle } from '../models/Cycle.js';
import { predict } from './predictionEngine.js';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendReminder(email: string, subject: string, text: string): Promise<void> {
  await transporter.sendMail({
    from: process.env.SMTP_FROM || 'noreply@womenhealthtracker.com',
    to: email,
    subject,
    text,
  });
}

export async function scheduleReminders(): Promise<void> {
  const users = await User.find({ notificationsEnabled: true });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (const user of users) {
    const cycles = await Cycle.find({ userId: user._id }).sort({ startDate: 1 });
    const prediction = predict(cycles);

    if (!prediction) continue;

    // Check if today is 3 days before predicted period start
    const threeDaysBefore = new Date(prediction.nextPeriodStart);
    threeDaysBefore.setDate(threeDaysBefore.getDate() - 3);
    threeDaysBefore.setHours(0, 0, 0, 0);

    if (today.getTime() === threeDaysBefore.getTime()) {
      await sendReminder(
        user.email,
        'Period Reminder',
        `Your period is predicted to start in 3 days on ${prediction.nextPeriodStart.toDateString()}.`
      );
    }

    // Check if today is the first day of fertile window
    const fertileStart = new Date(prediction.fertileWindowStart);
    fertileStart.setHours(0, 0, 0, 0);

    if (today.getTime() === fertileStart.getTime()) {
      await sendReminder(
        user.email,
        'Fertile Window Reminder',
        `Your fertile window starts today and ends on ${prediction.fertileWindowEnd.toDateString()}.`
      );
    }
  }
}
