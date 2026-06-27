/**
 * Runtime validation schemas.
 * These are plain-object validators used to sanitise data before writing
 * to Firestore. They mirror the TypeScript types but run at runtime.
 *
 * When you add a new field to a Firestore document, add it here too so
 * the sanitize functions strip unknown keys before writing.
 */

import type { Incident, User, Notification, Resource, Department, Report } from '../types';

type Sanitizer<T> = (raw: Partial<T>) => Partial<T>;

function pick<T extends object>(obj: Partial<T>, keys: (keyof T)[]): Partial<T> {
  const result: Partial<T> = {};
  keys.forEach(k => { if (k in obj) result[k] = obj[k]; });
  return result;
}

export const sanitizeIncident: Sanitizer<Incident> = (raw) =>
  pick(raw, [
    'citizenId', 'citizenName', 'phone', 'issueType', 'description',
    'location', 'lat', 'lng', 'ward', 'status', 'priority',
    'assignedTeam', 'assignedAt', 'resolvedAt', 'imageUrls',
    'aiCategory', 'aiSeverity',
  ]);

export const sanitizeUser: Sanitizer<User> = (raw) =>
  pick(raw, ['name', 'email', 'phone', 'role', 'department', 'ward', 'verified']);

export const sanitizeNotification: Sanitizer<Notification> = (raw) =>
  pick(raw, ['userId', 'title', 'message', 'type', 'read']);

export const sanitizeResource: Sanitizer<Resource> = (raw) =>
  pick(raw, ['name', 'type', 'status', 'location', 'eta', 'members', 'specialty', 'assignedTo']);

export const sanitizeDepartment: Sanitizer<Department> = (raw) =>
  pick(raw, ['name', 'headName', 'headEmail', 'openCases', 'resolved', 'performance', 'contactPhone']);

export const sanitizeReport: Sanitizer<Report> = (raw) =>
  pick(raw, ['title', 'period', 'generatedBy', 'fileSize', 'status', 'downloadUrl']);
