import { createApp }      from './config/app';
import { env, validateEnv } from './config/env';
import logger              from './utils/logger';
import { initFirebase }    from './firebase/admin';

async function bootstrap() {
  // 1. Validate environment
  validateEnv();

  // 2. Init optional Firebase (no-op if keys missing)
  await initFirebase();

  // 3. Start HTTP server
  const app    = createApp();
  const server = app.listen(env.port, () => {
    logger.info('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    logger.info('  🏛️  CivicFlow AI — Backend Server');
    logger.info(`  🚀  Running  : http://localhost:${env.port}`);
    logger.info(`  🔗  API Base : http://localhost:${env.port}/api/${env.apiVersion}`);
    logger.info(`  ❤️   Health   : http://localhost:${env.port}/health`);
    logger.info(`  🌱  ENV      : ${env.nodeEnv}`);
    logger.info('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  });

  // 4. Graceful shutdown
  const shutdown = (signal: string) => {
    logger.info(`${signal} received — shutting down gracefully`);
    server.close(() => {
      logger.info('Server closed');
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10_000);
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT',  () => shutdown('SIGINT'));

  process.on('unhandledRejection', (reason) => {
    logger.error('Unhandled Rejection', { reason });
  });
  process.on('uncaughtException', (err) => {
    logger.error('Uncaught Exception', { err });
    process.exit(1);
  });

  return server;
}

bootstrap().catch((err) => {
  console.error('Fatal startup error:', err);
  process.exit(1);
});
