import { Request, Response, NextFunction } from 'express';
import logger from '../utils/logger';
import { sendError } from '../utils/response';

export interface AppError extends Error {
  statusCode?: number;
  code?:       string;
}

/** Central error-handling middleware — must be last in the Express chain */
export function errorHandler(
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const statusCode = err.statusCode ?? 500;
  const code       = err.code       ?? 'INTERNAL_ERROR';
  const message    = err.message    ?? 'An unexpected error occurred';

  logger.error(`[${code}] ${message}`, {
    statusCode,
    stack: err.stack,
  });

  sendError(res, message, code, statusCode);
}

/** 404 catch-all — must come before errorHandler */
export function notFoundHandler(req: Request, res: Response): void {
  sendError(res, `Route ${req.method} ${req.originalUrl} not found`, 'NOT_FOUND', 404);
}
