import mongoose from 'mongoose';
import { getMongoUri } from './env.config.ts';
import { logger } from '../utils/logger.ts';
import { processCleanup } from '../utils/processCleanup.ts';

/**
 * Database Connection Error
 */
export class DatabaseConnectionError extends Error {
  constructor(message: string, public readonly cause?: Error) {
    super(message);
    this.name = 'DatabaseConnectionError';
  }
}

let isInitialized = false;

/**
 * Initialize database connection
 */
export const initializeDB = async (): Promise<mongoose.Connection> => {
  try {
    if (isInitialized && mongoose.connection.readyState === 1) {
      return mongoose.connection;
    }

    const mongoURI = getMongoUri();

    await mongoose.connect(mongoURI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      retryWrites: true,
      retryReads: true,
    });

    // Register for cleanup
    processCleanup.registerDatabaseConnection('main-db', mongoose.connection);

    isInitialized = true;
    logger.info('MongoDB database connected successfully');
    
    return mongoose.connection;
  } catch (error) {
    logger.error('Database connection error:', error);
    throw new DatabaseConnectionError('Failed to connect to database', error as Error);
  }
};

/**
 * Get the current connection or throw if not available
 */
export const getConnection = (): mongoose.Connection => {
  if (!isInitialized || mongoose.connection.readyState !== 1) {
    throw new DatabaseConnectionError('Database connection is not available. Call initializeDB() first.');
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
 * Close database connection
 */
export const closeConnection = async (): Promise<void> => {
  try {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
    isInitialized = false;
    logger.info('Database connection closed');
  } catch (error) {
    logger.error('Error closing database connection:', error);
    throw error;
  }
};