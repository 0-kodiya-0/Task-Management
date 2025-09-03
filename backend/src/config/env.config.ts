import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

// ES module equivalents
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define required environment variables
export const REQUIRED_ENV_VARS = [
  'JWT_SECRET',
  'MONGODB_URI',
]

// Define optional environment variables with defaults
export const OPTIONAL_ENV_VARS = {
  NODE_ENV: 'development',
  PORT: '3000',
  FRONTEND_URL: 'http://localhost:5173',
}

type RequiredEnvVar = (typeof REQUIRED_ENV_VARS)[number];
type OptionalEnvVar = keyof typeof OPTIONAL_ENV_VARS;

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
    const possiblePaths = [
      path.resolve(process.cwd(), '.env'),
      path.resolve(__dirname, '../../.env'),
      path.resolve(__dirname, '../../../.env'),
    ];

    for (const envPath of possiblePaths) {
      if (fs.existsSync(envPath)) {
        dotenv.config({ path: envPath });
        return;
      }
    }
  }

  private validateAndCacheEnvironment(): void {
    this.loadEnvironmentFile();

    const missingVars: string[] = [];

    // Check required variables
    for (const varName of REQUIRED_ENV_VARS) {
      const value = process.env[varName];
      if (!value) {
        missingVars.push(varName);
      } else {
        this.configCache[varName] = value;
      }
    }

    // Cache optional variables with defaults
    for (const [varName, defaultValue] of Object.entries(OPTIONAL_ENV_VARS)) {
      const value = process.env[varName] || defaultValue;
      this.configCache[varName] = value;
    }

    // Exit if missing required variables
    if (missingVars.length > 0) {
      throw new Error(`Missing required environment variables: ${missingVars}`);
    }

    this.isInitialized = true;
  }

  public initialize(): void {
    if (!this.isInitialized) {
      this.validateAndCacheEnvironment();
    }
  }

  public get(key: RequiredEnvVar | OptionalEnvVar): string {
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
}

// Export singleton instance
export const envConfig = EnvironmentConfig.getInstance();

// Convenience getters for commonly used variables
export const getJwtSecret = (): string => envConfig.get('JWT_SECRET');
export const getPort = (): number => parseInt(envConfig.get('PORT'));
export const getNodeEnv = (): string => envConfig.get('NODE_ENV');
export const getMongoUri = (): string => envConfig.get('MONGODB_URI');
export const getFrontendUrl = (): string => envConfig.get('FRONTEND_URL');