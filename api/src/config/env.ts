import { z } from 'zod';

// Load .env (Node >= 20.12). Real environment variables always win.
try {
  process.loadEnvFile();
} catch {
  /* no .env file — rely on the real environment */
}

const bool = z
  .enum(['true', 'false', '1', '0'])
  .default('false')
  .transform((v) => v === 'true' || v === '1');

/** Empty strings count as "not set". */
const optionalString = z
  .string()
  .optional()
  .transform((v) => (v && v.trim() ? v.trim() : undefined));

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().positive().default(5000),
  CORS_ORIGIN: z
    .string()
    .default('http://localhost:3000')
    .transform((v) => v.split(',').map((s) => s.trim()).filter(Boolean)),
  TRUST_PROXY: bool,

  // Mail settings are OPTIONAL so the API always starts.
  // Until they are filled in, POST /api/contact answers 503 "email not configured".
  SMTP_HOST: optionalString,
  SMTP_PORT: z.coerce.number().int().positive().default(587),
  SMTP_SECURE: bool,
  SMTP_USER: optionalString,
  SMTP_PASS: optionalString,

  MAIL_FROM: optionalString,
  CONTACT_TO: z
    .string()
    .optional()
    .transform((v) => (v ?? '').split(',').map((s) => s.trim()).filter(Boolean)),
  AUTO_REPLY_ENABLED: bool,
  COMPANY_NAME: z.string().default('Our team'),

  RATE_LIMIT_WINDOW_MINUTES: z.coerce.number().positive().default(15),
  RATE_LIMIT_MAX: z.coerce.number().int().positive().default(5),
});

// Treat empty values (e.g. `SMTP_PORT=`) as "not set" so defaults apply.
const rawEnv = Object.fromEntries(Object.entries(process.env).filter(([, v]) => v !== undefined && v.trim() !== ''));
const parsed = envSchema.safeParse(rawEnv);

if (!parsed.success) {
  console.error('❌ Invalid or missing environment variables:');
  for (const issue of parsed.error.issues) {
    console.error(`   - ${issue.path.join('.')}: ${issue.message}`);
  }
  console.error('   Check the values in api/.env (see api/.env.example).');
  process.exit(1);
}

export const env = parsed.data;

/** True when every setting needed to send mail is present. */
export const mailConfigured = Boolean(
  env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS && env.MAIL_FROM && env.CONTACT_TO.length,
);
export type Env = typeof env;
