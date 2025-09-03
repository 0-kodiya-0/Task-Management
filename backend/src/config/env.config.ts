import dotenv from 'dotenv';
import path from 'path';

// ES module equivalents

// Define required environment variables
export const REQUIRED_ENV_VARS = ['JWT_SECRET'];

// Define conditionally required environment variables
export const CONDITIONALLY_REQUIRED_ENV_VARS = {
  MONGODB_URI: (config: Record<string, string>) =>
    !config.USE_MEMORY_DB || config.USE_MEMORY_DB === 'false',
};

// Define optional environment variables with defaults
export const OPTIONAL_ENV_VARS = {
  NODE_ENV: 'development',
  PORT: '3000',
  FRONTEND_URL: 'http://localhost:5173',
  USE_MEMORY_DB: 'false',
  MEMORY_DB_NAME: 'test-accounts-db',
  MEMORY_DB_PATH: './.temp/db',
  MEMORY_DB_PORT: '27017',
  MEMORY_DB_VERSION: '7.0.0',
};

type RequiredEnvVar = (typeof REQUIRED_ENV_VARS)[number];
type ConditionallyRequiredEnvVar = keyof typeof CONDITIONALLY_REQUIRED_ENV_VARS;
type OptionalEnvVar = keyof typeof OPTIONAL_ENV_VARS;
type AllEnvVar = RequiredEnvVar | ConditionallyRequiredEnvVar | OptionalEnvVar;

// Environment configuration cache
class EnvironmentConfig {
  private static instance: EnvironmentConfig;
  private configCache: Record<string, string> = {};
  private isInitialized = false;

  private constructor() {}

  static getInstance(): EnvironmentConfig {
    if (!EnvironmentConfig.instance) {
      EnvironmentConfig.instance = new EnvironmentConfig();
    }
    return EnvironmentConfig.instance;
  }

  private loadEnvironmentFile(): void {
    dotenv.config({ path: path.resolve(process.cwd(), '.env'), quiet: true });
  }

  private validateAndCacheEnvironment(): void {
    this.loadEnvironmentFile();

    const missingVars: string[] = [];

    // Cache optional variables with defaults first
    for (const [varName, defaultValue] of Object.entries(OPTIONAL_ENV_VARS)) {
      const value = process.env[varName] || defaultValue;
      this.configCache[varName] = value;
    }

    // Check required variables
    for (const varName of REQUIRED_ENV_VARS) {
      const value = process.env[varName];
      if (!value) {
        missingVars.push(varName);
      } else {
        this.configCache[varName] = value;
      }
    }

    // Check conditionally required variables
    for (const [varName, condition] of Object.entries(
      CONDITIONALLY_REQUIRED_ENV_VARS
    )) {
      if (condition(this.configCache)) {
        const value = process.env[varName];
        if (!value) {
          missingVars.push(varName);
        } else {
          this.configCache[varName] = value;
        }
      } else {
        // Set to empty string if not required
        this.configCache[varName] = process.env[varName] || '';
      }
    }

    // Exit if missing required variables
    if (missingVars.length > 0) {
      throw new Error(
        `Missing required environment variables: ${missingVars.join(', ')}`
      );
    }

    this.isInitialized = true;
  }

  public initialize(): void {
    if (!this.isInitialized) {
      this.validateAndCacheEnvironment();
    }
  }

  public get(key: AllEnvVar): string {
    if (!this.isInitialized) {
      this.initialize();
    }
    return this.configCache[key];
  }

  public isProduction(): boolean {
    return this.get('NODE_ENV') === 'production';
  }

  public isDevelopment(): boolean {
    return this.get('NODE_ENV') === 'development';
  }

  public isTest(): boolean {
    return this.get('NODE_ENV') === 'test';
  }

  public useMemoryDB(): boolean {
    return this.get('USE_MEMORY_DB').toLowerCase() === 'true';
  }
}

// Export singleton instance
export const envConfig = EnvironmentConfig.getInstance();

// Convenience getters for commonly used variables
export const getJwtSecret = (): string => envConfig.get('JWT_SECRET');
export const getPort = (): number => parseInt(envConfig.get('PORT'));
export const getNodeEnv = (): string => envConfig.get('NODE_ENV');
export const getMongoUri = (): string => envConfig.get('MONGODB_URI');
export const getFrontendUrl = (): string => envConfig.get('FRONTEND_URL');

// Memory DB configuration getters
export const useMemoryDB = (): boolean => envConfig.useMemoryDB();
export const getMemoryDBName = (): string => envConfig.get('MEMORY_DB_NAME');
export const getMemoryDBPath = (): string => envConfig.get('MEMORY_DB_PATH');
export const getMemoryDBPort = (): number =>
  parseInt(envConfig.get('MEMORY_DB_PORT'));
export const getMemoryDBVersion = (): string =>
  envConfig.get('MEMORY_DB_VERSION');
