import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { authenticate } from '../middleware/authenticate.js';
import { validate } from '../middleware/validate.js';
import { getSymptomLogs, upsertSymptomLog } from '../services/symptomService.js';

const router = Router();

router.use(authenticate);

const symptomBodySchema = z.object({
  date: z.string().date(),
  painLevel: z.number().int().min(1).max(10),
  mood: z.enum(['happy', 'neutral', 'sad', 'anxious', 'irritable']),
  energyLevel: z.number().int().min(1).max(10),
  flowIntensity: z.enum(['none', 'light', 'medium', 'heavy']),
});

router.get('/', async (req: Request, res: Response) => {
  try {
    const logs = await getSymptomLogs(req.user!.userId);
    res.status(200).json(logs);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to retrieve symptom logs';
    res.status(500).json({ error: message });
  }
});

router.post('/', validate(symptomBodySchema), async (req: Request, res: Response) => {
  try {
    const { date, painLevel, mood, energyLevel, flowIntensity } = req.body as {
      date: string;
      painLevel: number;
      mood: 'happy' | 'neutral' | 'sad' | 'anxious' | 'irritable';
      energyLevel: number;
      flowIntensity: 'none' | 'light' | 'medium' | 'heavy';
    };
    const log = await upsertSymptomLog(req.user!.userId, new Date(date), {
      painLevel,
      mood,
      energyLevel,
      flowIntensity,
    });
    res.status(200).json(log);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to save symptom log';
    res.status(400).json({ error: message });
  }
});

export default router;
