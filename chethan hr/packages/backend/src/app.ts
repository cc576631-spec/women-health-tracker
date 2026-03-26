import express from 'express';
import cors from 'cors';
import authRouter from './routes/auth.js';
import cyclesRouter from './routes/cycles.js';
import symptomsRouter from './routes/symptoms.js';
import exportRouter from './routes/export.js';
import notificationsRouter from './routes/notifications.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/cycles', cyclesRouter);
app.use('/api/symptoms', symptomsRouter);
app.use('/api/export', exportRouter);
app.use('/api/notifications', notificationsRouter);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Global error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

export default app;
