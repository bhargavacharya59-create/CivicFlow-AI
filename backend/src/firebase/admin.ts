/**
 * Firebase Admin SDK initializer.
 *
 * When FIREBASE_PROJECT_ID is present in .env, this initializes the real
 * Firebase Admin SDK. Otherwise it returns null so every service gracefully
 * falls back to the in-memory mock store.
 *
 * HOW TO ACTIVATE:
 *   1. Go to Firebase Console → Project Settings → Service Accounts
 *   2. Generate a new private key — download the JSON
 *   3. Set these in .env:
 *        FIREBASE_PROJECT_ID=your-project-id
 *        FIREBASE_CLIENT_EMAIL=firebase-adminsdk-...@your-project.iam.gserviceaccount.com
 *        FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
 *        FIREBASE_STORAGE_BUCKET=your-project.appspot.com
 */

import { env } from '../config/env';
import logger   from '../utils/logger';

// We import dynamically so the package is optional until Firebase is configured
let adminApp: import('firebase-admin/app').App | null = null;
let firestoreDb: import('firebase-admin/firestore').Firestore | null = null;
let storageInstance: import('firebase-admin/storage').Storage | null = null;
let authInstance: import('firebase-admin/auth').Auth | null = null;

export async function initFirebase(): Promise<void> {
  if (!env.firebase.projectId) {
    logger.info('  📦  Firebase: NOT configured — running with in-memory mock store');
    return;
  }

  try {
    const { initializeApp, cert, getApps } = await import('firebase-admin/app');
    const { getFirestore }                  = await import('firebase-admin/firestore');
    const { getStorage }                    = await import('firebase-admin/storage');
    const { getAuth }                       = await import('firebase-admin/auth');

    if (getApps().length === 0) {
      adminApp = initializeApp({
        credential: cert({
          projectId:   env.firebase.projectId,
          privateKey:  env.firebase.privateKey.replace(/\\n/g, '\n'),
          clientEmail: env.firebase.clientEmail,
        }),
        storageBucket: env.firebase.storageBucket,
      });
    } else {
      adminApp = getApps()[0];
    }

    firestoreDb      = getFirestore(adminApp);
    storageInstance  = getStorage(adminApp);
    authInstance     = getAuth(adminApp);

    logger.info(`  🔥  Firebase: Connected — project "${env.firebase.projectId}"`);
  } catch (err) {
    logger.error('  ❌  Firebase init failed — falling back to mock store', { err });
    adminApp = null;
  }
}

export function getDb():      import('firebase-admin/firestore').Firestore | null { return firestoreDb; }
export function getBucket():  import('firebase-admin/storage').Storage    | null { return storageInstance; }
export function getFireAuth():import('firebase-admin/auth').Auth          | null { return authInstance; }
export function isFirebaseReady(): boolean { return adminApp !== null && firestoreDb !== null; }
