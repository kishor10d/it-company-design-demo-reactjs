import { env, mailConfigured } from './config/env.js';
import app from './app.js';

const server = app.listen(env.PORT, () => {
  console.log(`✅ API listening on http://localhost:${env.PORT} (${env.NODE_ENV})`);
  console.log(`   Allowed origins: ${env.CORS_ORIGIN.join(', ')}`);
  // No SMTP connection check at start-up — mail settings never block the API.
  if (mailConfigured) {
    console.log(`✉️  Mail settings found — enquiries go to ${env.CONTACT_TO.join(', ')}`);
  } else {
    console.log('ℹ️  Mail settings not set (SMTP_* / MAIL_FROM / CONTACT_TO) — /api/contact will return 503 until they are added to .env');
  }
});

function shutdown(signal: string) {
  console.log(`${signal} received, closing server...`);
  server.close(() => process.exit(0));
}
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
