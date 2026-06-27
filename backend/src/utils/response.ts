import { Response } from 'express';
import type { ApiSuccess, ApiError, PaginationMeta } from '../types';

export function sendSuccess<T>(
  res: Response,
  data: T,
  message = 'Success',
  statusCode = 200,
  meta?: PaginationMeta,
): void {
  const body: ApiSuccess<T> = { success: true, data, message, ...(meta ? { meta } : {}) };
  res.status(statusCode).json(body);
}

export function sendError(
  res: Response,
  message: string,
  code = 'INTERNAL_ERROR',
  statusCode = 500,
  details?: unknown,
): void {
  const body: ApiError = {
    success: false,
    error: { code, message, ...(details !== undefined ? { details } : {}) },
  };
  res.status(statusCode).json(body);
}

export function sendCreated<T>(res: Response, data: T, message = 'Created'): void {
  sendSuccess(res, data, message, 201);
}

export function sendNotFound(res: Response, resource = 'Resource'): void {
  sendError(res, `${resource} not found`, 'NOT_FOUND', 404);
}

export function sendUnauthorized(res: Response, message = 'Unauthorized'): void {
  sendError(res, message, 'UNAUTHORIZED', 401);
}

export function sendForbidden(res: Response, message = 'Forbidden'): void {
  sendError(res, message, 'FORBIDDEN', 403);
}

export function sendValidationError(res: Response, details: unknown): void {
  sendError(res, 'Validation failed', 'VALIDATION_ERROR', 422, details);
}
