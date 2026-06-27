/**
 * Firebase Auth helpers.
 * Wraps Firebase Admin Auth for token verification and user management.
 * Falls back gracefully when Firebase is not configured.
 */

import { getFireAuth, isFirebaseReady } from './admin';
import logger from '../utils/logger';

export interface DecodedToken {
  uid:   string;
  email: string;
  role:  string;
}

/**
 * Verify a Firebase ID token sent in the Authorization header.
 * Returns the decoded payload, or null if invalid / Firebase not ready.
 */
export async function verifyIdToken(idToken: string): Promise<DecodedToken | null> {
  if (!isFirebaseReady()) {
    // Mock decode for development
    try {
      const [, payload] = idToken.split('.');
      const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString());
      return {
        uid:   decoded.sub   ?? 'mock-uid',
        email: decoded.email ?? 'mock@civicflow.dev',
        role:  decoded.role  ?? 'citizen',
      };
    } catch {
      return { uid: 'mock-uid', email: 'mock@civicflow.dev', role: 'citizen' };
    }
  }

  try {
    const decoded = await getFireAuth()!.verifyIdToken(idToken);
    return {
      uid:   decoded.uid,
      email: decoded.email   ?? '',
      role:  (decoded['role'] as string) ?? 'citizen',
    };
  } catch (err) {
    logger.warn('[Auth] Token verification failed', { err });
    return null;
  }
}

/**
 * Set a custom role claim on a Firebase user.
 * Call this after creating a government user account.
 */
export async function setUserRole(uid: string, role: string): Promise<void> {
  if (!isFirebaseReady()) {
    logger.debug(`[Auth] Firebase not ready — skipping setCustomClaims for ${uid}`);
    return;
  }
  await getFireAuth()!.setCustomUserClaims(uid, { role });
  logger.info(`[Auth] Role "${role}" set for uid ${uid}`);
}

/**
 * Revoke all refresh tokens for a user (logout / account suspension).
 */
export async function revokeUserTokens(uid: string): Promise<void> {
  if (!isFirebaseReady()) return;
  await getFireAuth()!.revokeRefreshTokens(uid);
  logger.info(`[Auth] Tokens revoked for uid ${uid}`);
}
