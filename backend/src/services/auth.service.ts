import { v4 as uuidv4 } from 'uuid';
import { users } from '../data/mockStore';
import { generateMockTokens } from '../utils/mockToken';
import type { IAuthService } from './interfaces';
import type { AuthPayload, LoginBody, CitizenLoginBody, RegisterBody, User } from '../types';

export class AuthService implements IAuthService {
  async loginGov(body: LoginBody): Promise<AuthPayload> {
    // Mock: accept any gov credentials, return matching user or first gov user
    const user = users.find(u => u.email === body.email && u.role !== 'citizen')
      ?? users.find(u => u.role === body.role)
      ?? users[0];
    return { user, tokens: generateMockTokens(user.id) };
  }

  async loginCitizen(body: CitizenLoginBody): Promise<AuthPayload> {
    const user = users.find(u => u.phone === body.phone && u.role === 'citizen')
      ?? users.find(u => u.role === 'citizen')
      ?? users[3];
    return { user, tokens: generateMockTokens(user.id) };
  }

  async register(body: RegisterBody): Promise<AuthPayload> {
    const newUser: User = {
      id:          `u-${uuidv4().slice(0, 8)}`,
      name:        body.name,
      email:       body.email,
      phone:       body.phone,
      role:        body.role,
      department:  body.department,
      ward:        undefined,
      verified:    false,
      createdAt:   new Date().toISOString(),
      updatedAt:   new Date().toISOString(),
    };
    users.push(newUser);
    return { user: newUser, tokens: generateMockTokens(newUser.id) };
  }

  async refreshToken(_token: string): Promise<{ accessToken: string; expiresIn: number }> {
    const tokens = generateMockTokens(uuidv4());
    return { accessToken: tokens.accessToken, expiresIn: tokens.expiresIn };
  }

  async logout(_userId: string): Promise<void> {
    // No-op for mock — token blacklisting will go here with Firebase
  }
}

export const authService = new AuthService();
