/**
 * Firestore collection names and document converters.
 *
 * These are the single source of truth for every Firestore collection path.
 * When Firebase is integrated, import these constants everywhere instead of
 * hardcoding strings.
 *
 * HOW TO USE:
 *   import { Collections } from '../models/collections';
 *   const snapshot = await db.collection(Collections.INCIDENTS).get();
 */

export const Collections = {
  USERS:          'users',
  INCIDENTS:      'incidents',
  DEPARTMENTS:    'departments',
  RESOURCES:      'resources',
  NOTIFICATIONS:  'notifications',
  REPORTS:        'reports',
  ANALYTICS:      'analytics',
  EMERGENCY_ALERTS: 'emergencyAlerts',
  AUDIT_LOGS:     'auditLogs',
} as const;

export type CollectionName = typeof Collections[keyof typeof Collections];

/**
 * Firestore document field maps.
 * These mirror the TypeScript interfaces exactly so future Firestore
 * implementations stay in sync with the type system.
 */
export const IncidentFields = {
  id:           'id',
  citizenId:    'citizenId',
  citizenName:  'citizenName',
  phone:        'phone',
  issueType:    'issueType',
  description:  'description',
  location:     'location',
  lat:          'lat',
  lng:          'lng',
  ward:         'ward',
  status:       'status',
  priority:     'priority',
  assignedTeam: 'assignedTeam',
  assignedAt:   'assignedAt',
  resolvedAt:   'resolvedAt',
  imageUrls:    'imageUrls',
  aiCategory:   'aiCategory',
  aiSeverity:   'aiSeverity',
  createdAt:    'createdAt',
  updatedAt:    'updatedAt',
} as const;

export const UserFields = {
  id:         'id',
  name:       'name',
  email:      'email',
  phone:      'phone',
  role:       'role',
  department: 'department',
  ward:       'ward',
  verified:   'verified',
  createdAt:  'createdAt',
  updatedAt:  'updatedAt',
} as const;

export const NotificationFields = {
  id:        'id',
  userId:    'userId',
  title:     'title',
  message:   'message',
  type:      'type',
  read:      'read',
  createdAt: 'createdAt',
} as const;

/**
 * Subcollection paths
 * e.g. incidents/{incidentId}/timeline
 */
export const SubCollections = {
  INCIDENT_TIMELINE:  'timeline',
  INCIDENT_COMMENTS:  'comments',
  USER_NOTIFICATIONS: 'notifications',
} as const;
