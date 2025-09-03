import type { Server } from 'http';
import type { Connection } from 'mongoose';
import { logger } from './logger';

interface CleanupResource {
  id: string;
  type: 'database-connection' | 'server' | 'custom';
  cleanup: () => Promise<void>;
}

class SimpleProcessCleanup {
  private static instance: SimpleProcessCleanup;
  private resources = new Map<string, CleanupResource>();
  private isCleaningUp = false;
  private signalHandlersRegistered = false;

  private constructor() {
    this.registerSignalHandlers();
  }

  static getInstance(): SimpleProcessCleanup {
    if (!SimpleProcessCleanup.instance) {
      SimpleProcessCleanup.instance = new SimpleProcessCleanup();
    }
    return SimpleProcessCleanup.instance;
  }

  private registerSignalHandlers(): void {
    if (this.signalHandlersRegistered) return;

    const signals = ['SIGINT', 'SIGTERM', 'SIGQUIT', 'SIGHUP'] as const;

    signals.forEach((signal) => {
      process.on(signal, async () => {
        logger.info(`Received ${signal}, initiating graceful shutdown...`);
        await this.cleanup(`Process ${signal}`);
        process.exit(0);
      });
    });

    process.on('uncaughtException', async (error) => {
      logger.error('Uncaught Exception:', error);
      await this.cleanup('Uncaught Exception');
      process.exit(1);
    });

    process.on('unhandledRejection', async (reason, promise) => {
      logger.error('Unhandled Rejection at:', { promise, reason });
      await this.cleanup('Unhandled Rejection');
      process.exit(1);
    });

    this.signalHandlersRegistered = true;
    logger.info('Process cleanup signal handlers registered');
  }

  registerCleanup(resource: CleanupResource): void {
    this.resources.set(resource.id, resource);
    logger.debug(`Registered cleanup resource: ${resource.id} (${resource.type})`);
  }

  registerDatabaseConnection(id: string, connection: Connection): void {
    this.registerCleanup({
      id,
      type: 'database-connection',
      cleanup: async () => {
        try {
          if (connection && typeof connection.close === 'function') {
            logger.info(`Closing database connection: ${id}`);
            await connection.close();
            logger.info(`Database connection closed: ${id}`);
          }
        } catch (error) {
          logger.error(`Error closing database connection ${id}:`, error);
        }
      },
    });
  }

  registerServer(id: string, server: Server): void {
    this.registerCleanup({
      id,
      type: 'server',
      cleanup: async () => {
        try {
          if (server && typeof server.close === 'function') {
            logger.info(`Closing server: ${id}`);
            await new Promise<void>((resolve) => {
              server.close(() => {
                logger.info(`Server closed: ${id}`);
                resolve();
              });
            });
          }
        } catch (error) {
          logger.error(`Error closing server ${id}:`, error);
        }
      },
    });
  }

  async cleanup(reason: string = 'Manual cleanup'): Promise<void> {
    if (this.isCleaningUp) {
      logger.warn('Cleanup already in progress, skipping...');
      return;
    }

    this.isCleaningUp = true;
    logger.info(`Starting graceful shutdown - Reason: ${reason}`);

    try {
      const cleanupPromises = Array.from(this.resources.values()).map(async (resource) => {
        try {
          logger.info(`Cleaning up resource: ${resource.id} (${resource.type})`);
          await Promise.race([
            resource.cleanup(),
            new Promise((_, reject) => setTimeout(() => reject(new Error('Cleanup timeout')), 5000)),
          ]);
        } catch (error) {
          logger.error(`Failed to cleanup resource ${resource.id}:`, error);
        }
      });

      await Promise.allSettled(cleanupPromises);
      logger.info('Graceful shutdown completed');
    } catch (error) {
      logger.error('Error during cleanup process:', error);
    } finally {
      this.isCleaningUp = false;
    }
  }
}

export const processCleanup = SimpleProcessCleanup.getInstance();