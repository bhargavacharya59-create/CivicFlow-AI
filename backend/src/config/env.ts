import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

function required(key: string): string {
  const val = process.env[key];
  if (!val && process.env.NODE_ENV === 'production') {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return val ?? '';
}

export const env = {
  port:       parseInt(process.env.PORT ?? '5000', 10),
  nodeEnv:    process.env.NODE_ENV ?? 'development',
  apiVersion: process.env.API_VERSION ?? 'v1',
  jwtSecret:  process.env.JWT_SECRET ?? 'civicflow-dev-secret-change-in-prod',
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:3000',
  logLevel:   process.env.LOG_LEVEL ?? 'debug',
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS ?? '900000', 10),
    max:      parseInt(process.env.RATE_LIMIT_MAX ?? '200', 10),
  },
  firebase: {
    projectId:   process.env.FIREBASE_PROJECT_ID   ?? '',
    privateKey:  process.env.FIREBASE_PRIVATE_KEY  ?? '',
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL ?? '',
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET ?? '',
  },
  gemini: {
    apiKey: process.env.GEMINI_API_KEY ?? '',
    model:  process.env.GEMINI_MODEL   ?? 'gemini-1.5-flash',
  },
  googleMaps: {
    apiKey: process.env.GOOGLE_MAPS_API_KEY ?? '',
  },
} as const;

/** Call once at startup to warn about missing optional integrations */
export function validateEnv(): void {
  const warnings: string[] = [];
  if (!env.firebase.projectId)   warnings.push('FIREBASE_PROJECT_ID — Firebase disabled, using mock data');
  if (!env.gemini.apiKey)        warnings.push('GEMINI_API_KEY — Gemini AI disabled, using mock responses');
  if (!env.googleMaps.apiKey)    warnings.push('GOOGLE_MAPS_API_KEY — Maps geocoding disabled');
  if (warnings.length) {
    warnings.forEach(w => console.warn(`  ⚠️  Missing: ${w}`));
  }
}

export type Env = typeof env;
