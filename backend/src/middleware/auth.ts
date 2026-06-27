import { Request, Response, NextFunction } from 'express';
import { sendUnauthorized, sendForbidden } from '../utils/response';
import type { UserRole } from '../types';

/**
 * Mock auth middleware.
 * In production: verify JWT with Firebase Admin SDK here.
 * For the prototype it accepts any Bearer token and injects a mock user.
 */
export function requireAuth(req: Request, _res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    sendUnauthorized(_res, 'Missing or invalid Authorization header');
    return;
  }
  // Decode mock payload — real implementation uses jwt.verify()
  try {
    const [, payload] = header.replace('Bearer ', '').split('.');
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString());
    (req as AuthRequest).userId = decoded.sub ?? 'mock-user';
  } catch {
    (req as AuthRequest).userId = 'mock-user';
  }
  next();
}

/**
 * Role-based access guard. Call after requireAuth.
 * Example: router.get('/gov', requireAuth, requireRole(['commissioner']), handler)
 */
export function requireRole(roles: UserRole[]) {
  return (_req: Request, res: Response, next: NextFunction): void => {
    // In production, read role from the verified JWT claim.
    // For now: always pass (role is not persisted in mock token).
    void roles; // satisfy TypeScript — roles will be used in real impl
    next();
  };
}

export interface AuthRequest extends Request {
  userId?: string;
}
