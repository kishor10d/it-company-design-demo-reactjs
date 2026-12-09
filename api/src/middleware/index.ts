import type { ErrorRequestHandler, RequestHandler } from 'express';
import { rateLimit } from 'express-rate-limit';
import { env } from '../config/env.js';

/** Per-IP limit for form submissions. */
export const contactRateLimit = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MINUTES * 60 * 1000,
  limit: env.RATE_LIMIT_MAX,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { ok: false, message: 'Too many submissions. Please try again in a few minutes.' },
});

export const notFound: RequestHandler = (_req, res) => {
  res.status(404).json({ ok: false, message: 'Not found' });
};

/** Last-resort error handler: logs details, returns a safe message. */
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  // Malformed JSON / body too large from express.json()
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, message: 'Invalid JSON body.' });
  }
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ ok: false, message: 'Request is too large.' });
  }
  console.error('Unhandled error:', err);
  res.status(500).json({
    ok: false,
    message: 'Something went wrong while sending your message. Please try again or email us directly.',
  });
};
