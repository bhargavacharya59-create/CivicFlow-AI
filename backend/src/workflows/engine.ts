/**
 * CivicFlow Workflow Engine
 *
 * Orchestrates the full incident lifecycle:
 *
 *   Citizen submits incident
 *     → validate & store
 *     → AI classifies (Gemini)
 *     → priority engine decides urgency
 *     → route to correct department
 *     → send notifications
 *     → update dashboard & analytics
 *
 * Each step is a pure async function so individual steps can be
 * swapped / extended without changing the overall flow.
 */

import { classifyIncident, classifyIncidentWithImage } from '../ai/classifier';
import { notifications, incidents }                    from '../data/mockStore';
import { incidentService }                             from '../services/incident.service';
import { notificationService }                         from '../services/notification.service';
import logger                                          from '../utils/logger';
import { v4 as uuidv4 }                               from 'uuid';
import type { Incident, Notification }                 from '../types';

// ─── Step 1: AI Classification ────────────────────────────────────────────

async function runClassification(
  incident: Incident,
  imageBase64?: string,
  imageMimeType?: string,
): Promise<Incident> {
  const result = imageBase64
    ? await classifyIncidentWithImage(incident.description, imageBase64, imageMimeType)
    : await classifyIncident(incident.description);

  const updated = await incidentService.update(incident.id, {
    priority:    result.priority,
    issueType:   result.issueType,
    aiCategory:  result.department,
    aiSeverity:  result.priority,
  });

  logger.info(`[Workflow] Classification done for ${incident.id}`, {
    issueType: result.issueType,
    priority:  result.priority,
  });

  return updated ?? incident;
}

// ─── Step 2: Priority Engine ──────────────────────────────────────────────

function shouldAutoEscalate(incident: Incident): boolean {
  return incident.priority === 'critical' || incident.issueType === 'fire' || incident.issueType === 'flood';
}

// ─── Step 3: Notification Dispatch ───────────────────────────────────────

async function dispatchNotifications(incident: Incident): Promise<void> {
  // Notify the citizen
  const citizenNotif: Notification = {
    id:        `n-${uuidv4().slice(0, 8)}`,
    userId:    incident.citizenId,
    title:     '✅ Report Received',
    message:   `Your incident report (${incident.id}) has been received and is being processed by our AI system.`,
    type:      'info',
    read:      false,
    createdAt: new Date().toISOString(),
  };
  notifications.push(citizenNotif);

  // Notify government executives for critical incidents
  if (shouldAutoEscalate(incident)) {
    const govNotif: Notification = {
      id:        `n-${uuidv4().slice(0, 8)}`,
      userId:    'u-001',  // Commissioner — real impl uses role query
      title:     `🚨 Critical: ${incident.id} — ${incident.issueType}`,
      message:   `${incident.issueType.replace(/-/g, ' ')} reported at ${incident.location}. AI classified as ${incident.priority} priority. Immediate action required.`,
      type:      'error',
      read:      false,
      createdAt: new Date().toISOString(),
    };
    notifications.push(govNotif);
    logger.warn(`[Workflow] Auto-escalated ${incident.id} to Commissioner`);
  }

  // Update citizen: status change
  const statusNotif: Notification = {
    id:        `n-${uuidv4().slice(0, 8)}`,
    userId:    incident.citizenId,
    title:     '🔍 Under Review',
    message:   `Your report (${incident.id}) has been reviewed by AI and assigned priority: ${incident.priority}. A response team will be allocated shortly.`,
    type:      'info',
    read:      false,
    createdAt: new Date().toISOString(),
  };
  notifications.push(statusNotif);

  logger.info(`[Workflow] Notifications dispatched for ${incident.id}`);
}

// ─── Step 4: Assignment Notification ─────────────────────────────────────

export async function notifyTeamAssigned(incident: Incident): Promise<void> {
  const notif: Notification = {
    id:        `n-${uuidv4().slice(0, 8)}`,
    userId:    incident.citizenId,
    title:     '👷 Team Assigned',
    message:   `${incident.assignedTeam} has been assigned to your incident (${incident.id}) and is en route to ${incident.location}.`,
    type:      'success',
    read:      false,
    createdAt: new Date().toISOString(),
  };
  notifications.push(notif);
  logger.info(`[Workflow] Team assignment notified for ${incident.id}`);
}

// ─── Step 5: Resolution Notification ─────────────────────────────────────

export async function notifyResolved(incident: Incident): Promise<void> {
  const notif: Notification = {
    id:        `n-${uuidv4().slice(0, 8)}`,
    userId:    incident.citizenId,
    title:     '✅ Issue Resolved',
    message:   `Your incident (${incident.id}) at ${incident.location} has been resolved. Thank you for helping improve your city!`,
    type:      'success',
    read:      false,
    createdAt: new Date().toISOString(),
  };
  notifications.push(notif);
  logger.info(`[Workflow] Resolution notified for ${incident.id}`);
}

// ─── Main Workflow Orchestrator ───────────────────────────────────────────

export interface WorkflowInput {
  incident:       Incident;
  imageBase64?:   string;
  imageMimeType?: string;
}

/**
 * Run the full incident submission workflow.
 * Called automatically when a citizen submits a new incident.
 *
 * Flow:
 *   1. AI classify
 *   2. Check auto-escalation
 *   3. Dispatch notifications
 */
export async function runIncidentWorkflow(input: WorkflowInput): Promise<Incident> {
  const { incident, imageBase64, imageMimeType } = input;
  logger.info(`[Workflow] Starting for incident ${incident.id}`);

  // Step 1: AI Classification
  let processed = await runClassification(incident, imageBase64, imageMimeType);

  // Step 2 & 3: Notifications
  await dispatchNotifications(processed);

  // Step 4 (optional): re-read the latest state
  processed = (await incidentService.findById(incident.id)) ?? processed;

  logger.info(`[Workflow] Complete for ${incident.id}`, {
    priority:  processed.priority,
    issueType: processed.issueType,
  });

  return processed;
}
