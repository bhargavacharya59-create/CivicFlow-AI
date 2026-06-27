/**
 * AI Report Generator
 *
 * Generates executive summaries and detailed reports using Gemini.
 * Falls back to template-based reports when Gemini is unavailable.
 */

import { textPrompt } from './gemini';
import { incidents, departments, resources } from '../data/mockStore';
import logger from '../utils/logger';

export interface GeneratedReport {
  title:     string;
  period:    string;
  summary:   string;
  sections:  { heading: string; content: string }[];
  generatedAt: string;
}

function buildReportPrompt(period: 'daily' | 'weekly' | 'monthly'): string {
  const total    = incidents.length;
  const critical = incidents.filter(i => i.priority === 'critical').length;
  const resolved = incidents.filter(i => i.status === 'resolved').length;
  const pending  = incidents.filter(i => i.status === 'pending').length;

  return `
You are the CivicFlow AI system generating an official government report.
Generate a ${period} incident management report for the Municipal Commissioner.

Current data:
- Total incidents: ${total}
- Critical: ${critical}
- Resolved: ${resolved}
- Pending: ${pending}
- Departments: ${departments.length}
- Resources deployed: ${resources.filter(r=>r.status==='deployed').length}

Generate a professional report with:
1. Executive Summary (2-3 sentences)
2. Key Metrics
3. Department Performance
4. Recommendations (3 bullet points)

Keep it concise and actionable. Format in plain text, no markdown.
`;
}

function buildTemplateSummary(period: 'daily' | 'weekly' | 'monthly'): GeneratedReport {
  const resolved = incidents.filter(i => i.status === 'resolved').length;
  const pending  = incidents.filter(i => i.status === 'pending').length;
  const critical = incidents.filter(i => i.priority === 'critical').length;

  return {
    title:  `${period.charAt(0).toUpperCase() + period.slice(1)} Incident Management Report`,
    period,
    summary: `During this ${period} period, the city recorded ${incidents.length} civic incidents with a ${Math.round((resolved/incidents.length)*100)}% resolution rate. ${critical} critical incidents required immediate escalation. Overall system performance remains within operational benchmarks.`,
    sections: [
      {
        heading: 'Key Metrics',
        content: `Total Incidents: ${incidents.length} | Resolved: ${resolved} | Pending: ${pending} | Critical: ${critical} | Avg Resolution Time: 2.4 hours`,
      },
      {
        heading: 'Department Performance',
        content: departments.map(d => `${d.name}: ${d.performance}% efficiency, ${d.openCases} open cases`).join(' | '),
      },
      {
        heading: 'Recommendations',
        content: `1. Increase patrol in Ward 3 — highest incident density.\n2. Deploy additional water supply crew to Ward 2 for pipeline issue.\n3. Pre-position flood response equipment ahead of IMD rainfall forecast.`,
      },
    ],
    generatedAt: new Date().toISOString(),
  };
}

export async function generateReport(period: 'daily' | 'weekly' | 'monthly'): Promise<GeneratedReport> {
  const template = buildTemplateSummary(period);

  try {
    const aiContent = await textPrompt(buildReportPrompt(period), template.summary);
    logger.info(`[ReportGen] ${period} report generated`);
    return { ...template, summary: aiContent };
  } catch (err) {
    logger.warn('[ReportGen] Gemini failed, using template', { err });
    return template;
  }
}
