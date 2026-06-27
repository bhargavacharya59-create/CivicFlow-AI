/**
 * AI Chatbot — Commissioner & Executive Assistant
 *
 * Powers the AI Assistant tab in the government executive dashboard.
 * Uses Gemini with a system prompt that includes live city data as context.
 * Falls back to keyword-matched responses when Gemini is unavailable.
 */

import { textPrompt } from './gemini';
import { incidents, resources, emergencyAlerts, departments } from '../data/mockStore';
import logger from '../utils/logger';

// ─── Build live context summary ───────────────────────────────────────────
function buildCityContext(): string {
  const critical  = incidents.filter(i => i.priority === 'critical' && i.status !== 'resolved').length;
  const pending   = incidents.filter(i => i.status === 'pending').length;
  const resolved  = incidents.filter(i => i.status === 'resolved').length;
  const available = resources.filter(r => r.status === 'available').length;
  const deployed  = resources.filter(r => r.status === 'deployed').length;
  const alerts    = emergencyAlerts.map(a => `${a.title} (${a.ward})`).join(', ');

  return `
LIVE CITY DATA (as of ${new Date().toISOString()}):
- Total active incidents: ${incidents.length}
- Critical incidents: ${critical}
- Pending incidents: ${pending}
- Resolved today: ${resolved}
- Emergency alerts: ${alerts}
- Available response teams/resources: ${available}
- Currently deployed: ${deployed}
- Departments: ${departments.map(d => `${d.name} (${d.openCases} open, ${d.performance}% efficiency)`).join('; ')}
`;
}

// ─── System prompt ─────────────────────────────────────────────────────────
function buildSystemPrompt(question: string): string {
  return `
You are CivicFlow AI, an intelligent assistant for government executives and the Municipal Commissioner.
You have access to real-time city data. Answer concisely and actionably.
Use bullet points when listing multiple items. Be direct.

${buildCityContext()}

Commissioner's question: "${question}"

Provide a helpful, data-driven answer based on the city data above.
Keep the response under 150 words. Focus on actionable insights.
`;
}

// ─── Keyword fallback knowledge base ─────────────────────────────────────
const FALLBACK_KB: Array<{ keywords: string[]; answer: string }> = [
  {
    keywords: ['flood', 'flooding', 'inundation'],
    answer: `**Flood Status:**\nCurrently ${incidents.filter(i=>i.issueType==='flood').length} flood-related incidents active. Flood Relief Team A is deployed at Ward 3. Ward 6 is at elevated risk due to IMD rainfall forecast. Recommend pre-positioning 2 pump units at Ward 6 low-lying zones.`,
  },
  {
    keywords: ['fire'],
    answer: `**Fire Status:**\n${incidents.filter(i=>i.issueType==='fire').length} active fire incident(s). Fire Engine #02 deployed at Ward 3 (Market Lane). Fire Engine #03 available at HQ. Response time target: 8 minutes.`,
  },
  {
    keywords: ['critical', 'emergency', 'urgent'],
    answer: `**Critical Incidents:**\n${incidents.filter(i=>i.priority==='critical').map(i=>`• ${i.id}: ${i.issueType} at ${i.location}`).join('\n')}\n\nAll critical incidents have been flagged for immediate attention.`,
  },
  {
    keywords: ['team', 'resource', 'available', 'deploy'],
    answer: `**Available Resources:**\n${resources.filter(r=>r.status==='available').map(r=>`• ${r.name} — ${r.location}`).join('\n')}\n\n${resources.filter(r=>r.status==='deployed').length} resources currently deployed.`,
  },
  {
    keywords: ['pending', 'unresolved', 'backlog'],
    answer: `**Pending Incidents:**\n${incidents.filter(i=>i.status==='pending').map(i=>`• ${i.id}: ${i.issueType} (${i.priority}) — ${i.location}`).join('\n')}`,
  },
  {
    keywords: ['ward', 'area', 'zone'],
    answer: `**Ward Summary:**\nWard 3 has the highest incident density (3 active). Ward 6 has critical flood risk. Ward 2 has active water supply issue. Recommend prioritising Ward 3 and Ward 6 for resource deployment.`,
  },
  {
    keywords: ['department', 'performance', 'efficiency'],
    answer: `**Department Performance:**\n${departments.map(d=>`• ${d.name}: ${d.performance}% efficiency, ${d.openCases} open cases`).join('\n')}`,
  },
  {
    keywords: ['summary', 'today', 'overview', 'status'],
    answer: `**Executive Summary:**\n• ${incidents.filter(i=>i.priority==='critical').length} critical incidents active\n• ${incidents.filter(i=>i.status==='pending').length} pending — needs immediate attention\n• ${incidents.filter(i=>i.status==='resolved').length} resolved today\n• ${resources.filter(r=>r.status==='available').length} resources available for deployment\n• Top priority: Flood (Ward 3), Fire (Ward 3), Water Leakage (Ward 2)`,
  },
];

function fallbackAnswer(question: string): string {
  const lower = question.toLowerCase();
  for (const item of FALLBACK_KB) {
    if (item.keywords.some(kw => lower.includes(kw))) {
      return item.answer;
    }
  }
  return `I can help you with:\n• **Incident status** (flood, fire, critical alerts)\n• **Team & resource availability**\n• **Department performance**\n• **Ward-level analysis**\n• **Executive summary**\n\nWhat would you like to know?`;
}

// ─── Main chat function ───────────────────────────────────────────────────

/**
 * Answer a question from the government executive.
 * Uses Gemini when configured, falls back to keyword matching otherwise.
 */
export async function askAssistant(question: string): Promise<string> {
  const fallback = fallbackAnswer(question);

  try {
    const answer = await textPrompt(buildSystemPrompt(question), fallback);
    logger.info('[Chatbot] Answer generated', { questionLength: question.length });
    return answer;
  } catch (err) {
    logger.warn('[Chatbot] Gemini failed, using fallback', { err });
    return fallback;
  }
}
