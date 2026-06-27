import morgan from 'morgan';
import { env } from '../config/env';
import logger from '../utils/logger';

// Pipe morgan tokens into winston
const stream = {
  write: (message: string) => logger.http(message.trim()),
};

export const requestLogger = morgan(
  env.nodeEnv === 'production' ? 'combined' : 'dev',
  { stream },
);
