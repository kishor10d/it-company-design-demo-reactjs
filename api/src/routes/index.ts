import { Router } from 'express';
import { submitContact } from '../controllers/contact.controller.js';
import { contactRateLimit } from '../middleware/index.js';

export const router = Router();

router.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'rana-api', time: new Date().toISOString() });
});

router.post('/contact', contactRateLimit, submitContact);
