/**
 * Incident Classifier — Phase 4 Core Feature
 *
 * Takes citizen input (text description + optional image) and uses Gemini
 * to determine:
 *   - issueType   (flood / fire / road-accident / etc.)
 *   - priority    (low / medium / high / critical)
 *   - department  (which govt. dept to route to)
 *   - summary     (executive summary for the dashboard)
 *
 * Falls back to keyword-based heuristics when Gemini is unavailable.
 */

import { textPrompt, visionPrompt } from './gemini';
import type { IssueType, Priority } from '../types';
import logger from '../utils/logger';

export interface ClassificationResult {
  issueType:   IssueType;
  priority:    Priority;
  department:  string;
  aiSummary:   string;
  confidence:  number; // 0-1
}

// ─── Keyword fallback heuristics ──────────────────────────────────────────
const KEYWORD_MAP: Array<{ keywords: string[]; issueType: IssueType; priority: Priority; dept: string }> = [
  { keywords: ['flood', 'flooding', 'waterlog', 'submerged', 'inundation'],  issueType: 'flood',           priority: 'critical', dept: 'Disaster Management' },
  { keywords: ['fire', 'smoke', 'burning', 'blaze', 'flames'],               issueType: 'fire',            priority: 'critical', dept: 'Fire Department' },
  { keywords: ['accident', 'crash', 'pothole', 'road damage', 'injured'],    issueType: 'road-accident',   priority: 'high',     dept: 'Roads & Infrastructure' },
  { keywords: ['landslide', 'mudslide', 'collapse', 'hillside'],             issueType: 'landslide',       priority: 'high',     dept: 'Disaster Management' },
  { keywords: ['water', 'pipeline', 'leakage', 'burst', 'no water supply'],  issueType: 'water-leakage',   priority: 'high',     dept: 'Water Supply' },
  { keywords: ['power', 'electricity', 'outage', 'blackout', 'transformer'], issueType: 'power-outage',    priority: 'medium',   dept: 'Electricity' },
  { keywords: ['garbage', 'waste', 'trash', 'bin', 'dump', 'sanitation'],    issueType: 'garbage-overflow',priority: 'medium',   dept: 'Sanitation' },
  { keywords: ['tree', 'fallen', 'branch', 'blocking road'],                 issueType: 'tree-fall',       priority: 'medium',   dept: 'Roads & Infrastructure' },
];

function keywordClassify(description: string): ClassificationResult {
  const lower = description.toLowerCase();
  for (const rule of KEYWORD_MAP) {
    if (rule.keywords.some(kw => lower.includes(kw))) {
      return {
        issueType:  rule.issueType,
        priority:   rule.priority,
        department: rule.dept,
        aiSummary:  `Auto-classified as ${rule.issueType.replace(/-/g, ' ')} based on description. Routed to ${rule.dept}.`,
        confidence: 0.7,
      };
    }
  }
  return {
    issueType:  'other',
    priority:   'low',
    department: 'Administration',
    aiSummary:  'Could not automatically classify this incident. Manual review required.',
    confidence: 0.3,
  };
}

// ─── Parse Gemini JSON response ───────────────────────────────────────────
function parseGeminiJSON(raw: string): Partial<ClassificationResult> {
  try {
    // Gemini may wrap JSON in ```json ... ```
    const cleaned = raw.replace(/```json\s*/gi, '').replace(/```/g, '').trim();
    return JSON.parse(cleaned);
  } catch {
    return {};
  }
}

// ─── Main classifier ──────────────────────────────────────────────────────

const CLASSIFY_PROMPT = (description: string) => `
You are an AI assistant for a civic incident management system.
Analyze this incident report and return a JSON object ONLY (no markdown, no explanation).

Incident description: "${description}"

Return this exact JSON structure:
{
  "issueType": "one of: flood|fire|road-accident|landslide|water-leakage|power-outage|garbage-overflow|tree-fall|other",
  "priority": "one of: low|medium|high|critical",
  "department": "responsible government department name",
  "aiSummary": "2-3 sentence executive summary for the commissioner",
  "confidence": 0.0-1.0
}
`;

const VISION_PROMPT = (description: string) => `
You are an AI assistant for a civic incident management system.
Analyze this incident image and text description. Return a JSON object ONLY.

Text description: "${description}"

Return this exact JSON structure:
{
  "issueType": "one of: flood|fire|road-accident|landslide|water-leakage|power-outage|garbage-overflow|tree-fall|other",
  "priority": "one of: low|medium|high|critical",
  "department": "responsible government department name",
  "aiSummary": "2-3 sentence executive summary including what is visible in the image",
  "confidence": 0.0-1.0
}
`;

/**
 * Classify an incident from text description only.
 */
export async function classifyIncident(description: string): Promise<ClassificationResult> {
  const fallback = keywordClassify(description);

  try {
    const raw    = await textPrompt(CLASSIFY_PROMPT(description), JSON.stringify(fallback));
    const parsed = parseGeminiJSON(raw);

    if (parsed.issueType && parsed.priority) {
      logger.info('[Classifier] Gemini classification complete', { issueType: parsed.issueType });
      return { ...fallback, ...parsed } as ClassificationResult;
    }
  } catch (err) {
    logger.warn('[Classifier] Gemini failed, using heuristics', { err });
  }

  return fallback;
}

/**
 * Classify an incident from image + text description.
 * imageBase64: raw base64 string (no data URL prefix)
 */
export async function classifyIncidentWithImage(
  description: string,
  imageBase64: string,
  mimeType = 'image/jpeg',
): Promise<ClassificationResult> {
  const fallback = keywordClassify(description);

  try {
    const raw    = await visionPrompt(VISION_PROMPT(description), imageBase64, mimeType, JSON.stringify(fallback));
    const parsed = parseGeminiJSON(raw);

    if (parsed.issueType && parsed.priority) {
      logger.info('[Classifier] Gemini vision classification complete', { issueType: parsed.issueType });
      return { ...fallback, ...parsed } as ClassificationResult;
    }
  } catch (err) {
    logger.warn('[Classifier] Gemini vision failed, using heuristics', { err });
  }

  return fallback;
}
