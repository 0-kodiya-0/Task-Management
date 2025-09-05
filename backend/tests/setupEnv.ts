// Override for test environment
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'testEnvironmentJwtSecretKey';
process.env.USE_MEMORY_DB = 'true';
process.env.FRONTEND_URL = 'http://localhost:3000';
