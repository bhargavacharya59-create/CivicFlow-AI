import express, { Application, Request, Response } from 'express';
import cors        from 'cors';
import helmet      from 'helmet';
import rateLimit   from 'express-rate-limit';
import { env }     from './env';
import { requestLogger }  from '../middleware/requestLogger';
import { errorHandler, notFoundHandler } from '../middleware/errorHandler';
import apiRoutes   from '../routes/index';

export function createApp(): Application {
  const app = express();

  // ── Security headers ────────────────────────────────────────────────────
  app.use(helmet());

  // ── CORS ────────────────────────────────────────────────────────────────
  app.use(cors({
    origin:      env.corsOrigin,
    credentials: true,
    methods:     ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }));

  // ── Rate limiting ────────────────────────────────────────────────────────
  app.use(rateLimit({
    windowMs: env.rateLimit.windowMs,
    max:      env.rateLimit.max,
    standardHeaders: true,
    legacyHeaders:   false,
    message: { success: false, error: { code: 'RATE_LIMITED', message: 'Too many requests, please try again later.' } },
  }));

  // ── Body parsing ─────────────────────────────────────────────────────────
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));

  // ── HTTP request logging ─────────────────────────────────────────────────
  app.use(requestLogger);

  // ── Health check ─────────────────────────────────────────────────────────
  app.get('/health', (_req: Request, res: Response) => {
    res.json({
      success:   true,
      status:    'healthy',
      timestamp: new Date().toISOString(),
      uptime:    `${Math.floor(process.uptime())}s`,
      env:       env.nodeEnv,
      version:   'v1',
    });
  });

  // ── API routes ───────────────────────────────────────────────────────────
  app.use(`/api/${env.apiVersion}`, apiRoutes);

  // ── 404 & error handlers ─────────────────────────────────────────────────
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
