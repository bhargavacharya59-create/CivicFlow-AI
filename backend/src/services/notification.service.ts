import { notifications } from '../data/mockStore';
import type { INotificationService } from './interfaces';
import type { Notification } from '../types';

export class NotificationService implements INotificationService {
  async findByUser(userId: string): Promise<Notification[]> {
    return notifications
      .filter(n => n.userId === userId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async markRead(id: string): Promise<Notification | null> {
    const idx = notifications.findIndex(n => n.id === id);
    if (idx === -1) return null;
    notifications[idx] = { ...notifications[idx], read: true };
    return notifications[idx];
  }

  async markAllRead(userId: string): Promise<number> {
    let count = 0;
    notifications.forEach((n, i) => {
      if (n.userId === userId && !n.read) {
        notifications[i] = { ...n, read: true };
        count++;
      }
    });
    return count;
  }
}

export const notificationService = new NotificationService();
