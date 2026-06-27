/**
 * Firebase Storage helpers.
 * Falls back to a mock URL when Firebase is not configured.
 */

import { isFirebaseReady } from './admin';
import { v4 as uuidv4 }   from 'uuid';
import logger              from '../utils/logger';
import { env }             from '../config/env';

export interface UploadResult {
  url:      string;
  path:     string;
  fileName: string;
}

/**
 * Upload a buffer to Firebase Storage.
 * @param buffer    — file bytes
 * @param mimeType  — e.g. 'image/jpeg'
 * @param folder    — storage path prefix, e.g. 'incidents/CR-001'
 */
export async function uploadFile(
  buffer: Buffer,
  mimeType: string,
  folder = 'uploads',
): Promise<UploadResult> {
  const ext      = mimeType.split('/')[1] ?? 'bin';
  const fileName = `${uuidv4()}.${ext}`;
  const filePath = `${folder}/${fileName}`;

  if (!isFirebaseReady()) {
    logger.debug(`[Storage] Firebase not ready — mock URL for ${filePath}`);
    return {
      url:      `https://storage.googleapis.com/civicflow-mock/${filePath}`,
      path:     filePath,
      fileName,
    };
  }

  // Dynamic import to avoid hard dependency at module load time
  const { getStorage } = await import('firebase-admin/storage');
  const bucket = getStorage().bucket(env.firebase.storageBucket);
  const file   = bucket.file(filePath);

  await file.save(buffer, {
    metadata:  { contentType: mimeType },
    resumable: false,
  });

  await file.makePublic();
  const url = `https://storage.googleapis.com/${bucket.name}/${filePath}`;

  logger.info(`[Storage] Uploaded: ${url}`);
  return { url, path: filePath, fileName };
}

/**
 * Delete a file from Firebase Storage by its path.
 */
export async function deleteFile(filePath: string): Promise<void> {
  if (!isFirebaseReady()) return;
  try {
    const { getStorage } = await import('firebase-admin/storage');
    const bucket = getStorage().bucket(env.firebase.storageBucket);
    await bucket.file(filePath).delete();
    logger.info(`[Storage] Deleted: ${filePath}`);
  } catch (err) {
    logger.warn(`[Storage] Delete failed for ${filePath}`, { err });
  }
}
