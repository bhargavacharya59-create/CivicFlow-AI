import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/auth.service';
import { sendSuccess, sendCreated } from '../utils/response';

export const authController = {
  /** POST /api/v1/auth/login/gov */
  async loginGov(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const payload = await authService.loginGov(req.body);
      sendSuccess(res, payload, 'Login successful');
    } catch (err) { next(err); }
  },

  /** POST /api/v1/auth/login/citizen */
  async loginCitizen(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const payload = await authService.loginCitizen(req.body);
      sendSuccess(res, payload, 'Login successful');
    } catch (err) { next(err); }
  },

  /** POST /api/v1/auth/register */
  async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const payload = await authService.register(req.body);
      sendCreated(res, payload, 'Account created successfully');
    } catch (err) { next(err); }
  },

  /** POST /api/v1/auth/refresh */
  async refresh(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { refreshToken } = req.body as { refreshToken: string };
      const tokens = await authService.refreshToken(refreshToken);
      sendSuccess(res, tokens, 'Token refreshed');
    } catch (err) { next(err); }
  },

  /** POST /api/v1/auth/logout */
  async logout(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = (req as Request & { userId?: string }).userId ?? '';
      await authService.logout(userId);
      sendSuccess(res, null, 'Logged out successfully');
    } catch (err) { next(err); }
  },
};
