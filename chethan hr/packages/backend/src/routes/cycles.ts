import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { authenticate } from '../middleware/authenticate.js';
import { validate } from '../middleware/validate.js';
import { getCycles, createCycle, updateCycle, deleteCycle, NotFoundError } from '../services/cycleService.js';

const router = Router();

router.use(authenticate);

const cycleBodySchema = z.object({
  startDate: z.string().date(),
  cycleLength: z.number().int().min(21).max(45),
});

router.get('/', async (req: Request, res: Response) => {
  try {
    const cycles = await getCycles(req.user!.userId);
    res.status(200).json(cycles);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to retrieve cycles';
    res.status(500).json({ error: message });
  }
});

router.post('/', validate(cycleBodySchema), async (req: Request, res: Response) => {
  try {
    const { startDate, cycleLength } = req.body as { startDate: string; cycleLength: number };
    const cycle = await createCycle(req.user!.userId, new Date(startDate), cycleLength);
    res.status(201).json(cycle);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create cycle';
    res.status(400).json({ error: message });
  }
});

router.put('/:id', validate(cycleBodySchema), async (req: Request, res: Response) => {
  try {
    const { startDate, cycleLength } = req.body as { startDate: string; cycleLength: number };
    const cycle = await updateCycle(req.params.id, req.user!.userId, new Date(startDate), cycleLength);
    res.status(200).json(cycle);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update cycle';
    res.status(err instanceof NotFoundError ? 404 : 400).json({ error: message });
  }
});

router.delete('/:id', async (req: Request, res: Response) => {
  try {
    await deleteCycle(req.params.id, req.user!.userId);
    res.status(204).send();
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to delete cycle';
    res.status(err instanceof NotFoundError ? 404 : 400).json({ error: message });
  }
});

export default router;
