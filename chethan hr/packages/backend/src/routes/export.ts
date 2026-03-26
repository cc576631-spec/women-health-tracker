import { Router, Request, Response } from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { exportCsv } from '../services/exportService.js';

const router = Router();

router.use(authenticate);

router.get('/csv', async (req: Request, res: Response) => {
  try {
    const csv = await exportCsv(req.user!.userId);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="health-data.csv"');
    res.status(200).send(csv);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to export data';
    res.status(500).json({ error: message });
  }
});

export default router;
