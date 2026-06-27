/**
 * Escalation Rules Engine
 *
 * Automatically escalates incidents that have been pending too long,
 * or upgrades priority based on real-time conditions.
 *
 * In production this runs as a scheduled Cloud Function (every 15 min).
 * In the prototype it's called manually via GET /api/v1/workflows/run-escalation.
 */

import { incidents, notifications } from '../data/mockStore';
import { incidentService }          from '../services/incident.service';
import logger                       from '../utils/logger';
import { v4 as uuidv4 }            from 'uuid';
import type { Incident, Notification } from '../types';

// An incident is stale if pending for more than this many minutes
const STALE_THRESHOLD_MINUTES = 60;

function minutesAgo(isoString: string): number {
  return (Date.now() - new Date(isoString).getTime()) / 60_000;
}

export interface EscalationResult {
  escalated: number;
  details:   { id: string; reason: string }[];
}

/**
 * Run escalation checks on all incidents.
 * Returns a summary of what was escalated.
 */
export async function runEscalation(): Promise<EscalationResult> {
  const result: EscalationResult = { escalated: 0, details: [] };

  for (const incident of incidents) {
    if (incident.status !== 'pending') continue;

    const staleMinutes = minutesAgo(incident.createdAt);
    let shouldEscalate = false;
    let reason         = '';

    // Rule 1: Critical incident pending > 15 min
    if (incident.priority === 'critical' && staleMinutes > 15) {
      shouldEscalate = true;
      reason = `Critical incident pending for ${Math.round(staleMinutes)} minutes without team assignment`;
    }

    // Rule 2: High priority pending > 60 min
    if (incident.priority === 'high' && staleMinutes > STALE_THRESHOLD_MINUTES) {
      shouldEscalate = true;
      reason = `High priority incident pending for ${Math.round(staleMinutes)} minutes`;
    }

    // Rule 3: Flood/Fire auto-escalate to critical
    if ((incident.issueType === 'flood' || incident.issueType === 'fire') && incident.priority !== 'critical') {
      await incidentService.update(incident.id, { priority: 'critical' });
      shouldEscalate = true;
      reason = `${incident.issueType} automatically escalated to critical priority`;
    }

    if (shouldEscalate) {
      const notif: Notification = {
        id:        `n-${uuidv4().slice(0, 8)}`,
        userId:    'u-001',
        title:     `⚠️ Escalation: ${incident.id}`,
        message:   `${reason}. Location: ${incident.location}. Immediate action required.`,
        type:      'warning',
        read:      false,
        createdAt: new Date().toISOString(),
      };
      notifications.push(notif);

      result.escalated++;
      result.details.push({ id: incident.id, reason });
      logger.warn(`[Escalation] ${incident.id}: ${reason}`);
    }
  }

  logger.info(`[Escalation] Run complete — ${result.escalated} escalated`);
  return result;
}
