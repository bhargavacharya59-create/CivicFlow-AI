import { v4 as uuidv4 } from 'uuid';
import { reports } from '../data/mockStore';
import type { IReportService } from './interfaces';
import type { Report } from '../types';

export class ReportService implements IReportService {
  async findAll(period?: string): Promise<Report[]> {
    if (period && period !== 'all') return reports.filter(r => r.period === period);
    return [...reports];
  }

  async findById(id: string): Promise<Report | null> {
    return reports.find(r => r.id === id) ?? null;
  }

  async generate(title: string, period: Report['period'], generatedBy: string): Promise<Report> {
    const report: Report = {
      id:          `rp-${uuidv4().slice(0, 8)}`,
      title,
      period,
      generatedAt: new Date().toISOString(),
      generatedBy,
      fileSize:    `${(Math.random() * 5 + 1).toFixed(1)} MB`,
      status:      'ready',
    };
    reports.push(report);
    return report;
  }
}

export const reportService = new ReportService();
