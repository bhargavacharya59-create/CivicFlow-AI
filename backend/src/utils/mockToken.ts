import { v4 as uuidv4 } from 'uuid';
import type { AuthTokens } from '../types';

/**
 * Returns a deterministic-looking mock JWT structure.
 * Replace with real JWT signing (jsonwebtoken) when auth is wired up.
 */
export function generateMockTokens(userId: string): AuthTokens {
  const header  = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(JSON.stringify({ sub: userId, iat: Date.now(), jti: uuidv4() })).toString('base64url');
  const sig     = Buffer.from('mock-signature').toString('base64url');

  return {
    accessToken:  `${header}.${payload}.${sig}`,
    refreshToken: `${Buffer.from(uuidv4()).toString('base64url')}`,
    expiresIn:    3600,
  };
}
