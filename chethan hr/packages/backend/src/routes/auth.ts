import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { register, login } from '../services/authService.js';

const router = Router();

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

router.post('/register', validate(authSchema), async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body as { email: string; password: string };
    const token = await register(email, password);
    res.status(201).json({ token });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Registration failed';
    res.status(400).json({ error: message });
  }
});

router.post('/login', validate(authSchema), async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body as { email: string; password: string };
    const token = await login(email, password);
    res.status(200).json({ token });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Login failed';
    res.status(401).json({ error: message });
  }
});

export default router;
