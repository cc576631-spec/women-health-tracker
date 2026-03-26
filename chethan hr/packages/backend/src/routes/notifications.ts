import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { authenticate } from '../middleware/authenticate.js';
import { validate } from '../middleware/validate.js';
import { User } from '../models/User.js';

const router = Router();

router.use(authenticate);

const preferencesSchema = z.object({
  notificationsEnabled: z.boolean(),
  themePreference: z.enum(['light', 'dark', 'system']).optional(),
});

router.get('/preferences', async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.user!.userId);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.status(200).json({
      notificationsEnabled: user.notificationsEnabled,
      themePreference: user.themePreference,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to retrieve preferences';
    res.status(500).json({ error: message });
  }
});

router.put('/preferences', validate(preferencesSchema), async (req: Request, res: Response) => {
  try {
    const { notificationsEnabled, themePreference } = req.body as {
      notificationsEnabled: boolean;
      themePreference?: 'light' | 'dark' | 'system';
    };

    const updateData: Record<string, unknown> = { notificationsEnabled };
    if (themePreference !== undefined) {
      updateData.themePreference = themePreference;
    }

    const user = await User.findByIdAndUpdate(req.user!.userId, updateData, { new: true });
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.status(200).json({
      notificationsEnabled: user.notificationsEnabled,
      themePreference: user.themePreference,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update preferences';
    res.status(500).json({ error: message });
  }
});

export default router;
