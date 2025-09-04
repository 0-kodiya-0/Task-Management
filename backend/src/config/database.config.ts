import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import {
  getMongoUri,
  useMemoryDB,
  getMemoryDBName,
  getMemoryDBPath,
  getMemoryDBPort,
  getMemoryDBVersion,
  getNodeEnv,
} from './env.config.ts';
import { logger } from '../utils/logger.ts';
import { processCleanup } from '../utils/processCleanup.ts';

/**
 * Database Connection Error
 */
export class DatabaseConnectionError extends Error {
  constructor(
    message: string,
    public readonly cause?: Error
  ) {
    super(message);
    this.name = 'DatabaseConnectionError';
  }
}

let isInitialized = false;
let memoryServer: MongoMemoryServer | null = null;

/**
 * Initialize in-memory MongoDB server
 */
const initializeMemoryDB = async (): Promise<string> => {
  try {
    logger.info('Starting MongoDB Memory Server...');

    memoryServer = await MongoMemoryServer.create({
      instance: {
        dbName: getMemoryDBName(),
        dbPath: getMemoryDBPath(),
        port: getMemoryDBPort(),
      },
      binary: {
        version: getMemoryDBVersion(),
      },
    });

    const uri = memoryServer.getUri();
    logger.info(`MongoDB Memory Server started at: ${uri}`);

    // Register memory server for cleanup
    processCleanup.registerCleanup({
      id: 'memory-db-server',
      type: 'custom',
      cleanup: async () => {
        if (memoryServer) {
          logger.info('Stopping MongoDB Memory Server...');
          await memoryServer.stop();
          memoryServer = null;
          logger.info('MongoDB Memory Server stopped');
        }
      },
    });

    return uri;
  } catch (error) {
    logger.error('Failed to start MongoDB Memory Server:', error);
    throw new DatabaseConnectionError(
      'Failed to start in-memory database server',
      error as Error
    );
  }
};

/**
 * Initialize database connection
 */
export const initializeDB = async (): Promise<mongoose.Connection> => {
  try {
    if (isInitialized && mongoose.connection.readyState === 1) {
      return mongoose.connection;
    }

    let mongoURI: string;

    if (useMemoryDB() && getNodeEnv() !== 'production') {
      mongoURI = await initializeMemoryDB();
      logger.info('Using MongoDB Memory Server for database connection');
    } else {
      mongoURI = getMongoUri();
      logger.info('Using external MongoDB for database connection');
    }

    await mongoose.connect(mongoURI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      retryWrites: true,
      retryReads: true,
    });

    // Register mongoose connection for cleanup
    processCleanup.registerDatabaseConnection('main-db', mongoose.connection);

    isInitialized = true;
    logger.info(
      `MongoDB database connected successfully${useMemoryDB() ? ' (Memory Server)' : ''}`
    );

    return mongoose.connection;
  } catch (error) {
    logger.error('Database connection error:', error);
    throw new DatabaseConnectionError(
      'Failed to connect to database',
      error as Error
    );
  }
};

/**
 * Get the current connection or throw if not available
 */
export const getConnection = (): mongoose.Connection => {
  if (!isInitialized || mongoose.connection.readyState !== 1) {
    throw new DatabaseConnectionError(
      'Database connection is not available. Call initializeDB() first.'
    );
  }
  return mongoose.connection;
};

/**
 * Check if database is connected and ready
 */
export const isConnected = (): boolean => {
  return isInitialized && mongoose.connection.readyState === 1;
};

/**
 * Get memory server instance (for testing purposes)
 */
export const getMemoryServer = (): MongoMemoryServer | null => {
  return memoryServer;
};

/**
 * Close database connection and cleanup
 */
export const closeConnection = async (): Promise<void> => {
  try {
    // Close mongoose connection
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
      logger.info('Mongoose connection closed');
    }

    // Stop memory server if it exists
    if (memoryServer) {
      await memoryServer.stop();
      memoryServer = null;
      logger.info('MongoDB Memory Server stopped');
    }

    isInitialized = false;
    logger.info('Database connection cleanup completed');
  } catch (error) {
    logger.error('Error closing database connection:', error);
    throw error;
  }
};
