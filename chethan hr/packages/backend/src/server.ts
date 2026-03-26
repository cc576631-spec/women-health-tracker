import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';
import { startReminderJob } from './scheduler/reminderJob.js';

const MONGO_URI = process.env.MONGO_URI as string;
const PORT = process.env.PORT || 3000;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    startReminderJob();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err);
    process.exit(1);
  });
