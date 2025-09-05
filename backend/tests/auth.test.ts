import {
  describe,
  test,
  expect,
  beforeAll,
  afterAll,
  beforeEach,
} from 'vitest';
import testBase from './testBase.ts';
import { startServer } from '../src/index.ts';
import type { Server } from 'http';
import { initializeDB } from '../src/config/database.config.ts';
import { processCleanup } from '../src/utils/processCleanup.ts';
import TestAgent from 'supertest/lib/agent';

describe('Authentication API', () => {
  let testSession: TestAgent;
  let app: Server;

  // Setup and teardown
  beforeAll(async () => {
    app = await startServer();

    await initializeDB();

    testSession = testBase.createSuperTestSession(app);
    await testBase.resetDatabase();
    await testBase.seedDatabase();
  });

  afterAll(async () => {
    await processCleanup.cleanup();
  });

  describe('POST /api/auth/register', () => {
    beforeEach(async () => {
      await testBase.resetDatabase(false);
    });

    test('should handle invalid registration data', async () => {
      const testCases = [
        {
          userData: {
            name: '',
            email: 'test@example.com',
            password: 'password123',
          },
          expectedError: 'name is required',
        },
        {
          userData: {
            name: 'Test User',
            email: 'invalid-email',
            password: 'password123',
          },
          expectedError: 'invalid email',
        },
        {
          userData: {
            name: 'Test User',
            email: 'test@example.com',
            password: '123',
          },
          expectedError: 'password must be at least 6 characters',
        },
        {
          userData: {
            email: 'test@example.com',
            password: 'password123',
          },
          expectedError: 'name must be a string',
        },
      ];

      for (const testCase of testCases) {
        const response = await testSession
          .post('/api/auth/register')
          .send(testCase.userData);

        expect(response.status).toBe(400);
        expect(JSON.stringify(response.body).toLowerCase()).toContain(
          testCase.expectedError
        );
      }
    });

    test('should successfully register a new user and set cookie', async () => {
      const validResponse = await testSession.post('/api/auth/register').send({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
      });

      expect(validResponse.status).toBe(201);
      expect(validResponse.body.success).toBe(true);
      expect(validResponse.body.data).toHaveProperty('token');
      expect(validResponse.body.data).toHaveProperty('user');
      expect(validResponse.body.data.user.email).toBe('test@example.com');
      expect(validResponse.body.data.user.name).toBe('Test User');
      expect(validResponse.body.data.user).not.toHaveProperty('password');

      // Check that cookie is set
      expect(validResponse.headers['set-cookie']).toBeInTheDocument();
      const cookieHeader = validResponse.headers['set-cookie'][0];
      expect(cookieHeader).toContain('authToken=');
      expect(cookieHeader).toContain('HttpOnly');
    });

    test('should prevent duplicate email registration', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
      };

      // First registration should succeed
      const firstResponse = await testSession
        .post('/api/auth/register')
        .send(userData);

      expect(firstResponse.status).toBe(201);

      // Second registration with same email should fail
      const secondResponse = await testSession
        .post('/api/auth/register')
        .send(userData);

      expect(secondResponse.status).toBe(401);
      expect(secondResponse.body.success).toBe(false);
      expect(secondResponse.body.error.message.toLowerCase()).toContain(
        'already exists'
      );
    });
  });

  describe('POST /api/auth/login', () => {
    beforeAll(async () => {
      // Create a test user for login tests
      await testSession.post('/api/auth/register').send({
        name: 'Login Test User',
        email: 'login@example.com',
        password: 'password123',
      });
    });

    test('should handle invalid login data', async () => {
      const testCases = [
        {
          loginData: {
            email: '',
            password: 'password123',
          },
          expectedError: 'invalid email',
        },
        {
          loginData: {
            email: 'test@example.com',
            password: '',
          },
          expectedError: 'password is required',
        },
        {
          loginData: {
            email: 'invalid-email',
            password: 'password123',
          },
          expectedError: 'invalid email',
        },
      ];

      for (const testCase of testCases) {
        const response = await testSession
          .post('/api/auth/login')
          .send(testCase.loginData);

        expect(response.status).toBe(400);
        expect(JSON.stringify(response.body).toLowerCase()).toContain(
          testCase.expectedError
        );
      }
    });

    test('should reject invalid credentials', async () => {
      const testCases = [
        {
          email: 'nonexistent@example.com',
          password: 'password123',
        },
        {
          email: 'login@example.com',
          password: 'wrongpassword',
        },
      ];

      for (const testCase of testCases) {
        const response = await testSession
          .post('/api/auth/login')
          .send(testCase);

        expect(response.status).toBe(401);
        expect(response.body.success).toBe(false);
        expect(response.body.error.message.toLowerCase()).toContain('invalid');
      }
    });

    test('should successfully login with valid credentials and set cookie', async () => {
      const response = await testSession.post('/api/auth/login').send({
        email: 'login@example.com',
        password: 'password123',
      });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('token');
      expect(response.body.data).toHaveProperty('user');
      expect(response.body.data.user.email).toBe('login@example.com');
      expect(response.body.data.user).not.toHaveProperty('password');

      // Check that cookie is set
      expect(response.headers['set-cookie']).toBeInTheDocument();
      const cookieHeader = response.headers['set-cookie'][0];
      expect(cookieHeader).toContain('authToken=');
      expect(cookieHeader).toContain('HttpOnly');
    });
  });

  describe('GET /api/auth/me', () => {
    let authToken: string;
    let authCookies: string;

    beforeAll(async () => {
      // Register and get token
      const registerResponse = await testSession
        .post('/api/auth/register')
        .send({
          name: 'Me Test User',
          email: 'me@example.com',
          password: 'password123',
        });

      authToken = registerResponse.body.data.token;
      authCookies = registerResponse.headers['set-cookie'];
    });

    test('should require authentication', async () => {
      const response = await testSession.get('/api/auth/me');

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });

    test('should reject invalid token', async () => {
      const response = await testSession
        .get('/api/auth/me')
        .set('Authorization', 'Bearer invalid-token');

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });

    test('should return current user with valid token with authorization header', async () => {
      const response = await testSession
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.user.email).toBe('me@example.com');
      expect(response.body.data.user.name).toBe('Me Test User');
      expect(response.body.data.user).not.toHaveProperty('password');
    });

    test('should return current user with valid token with cookie', async () => {
      const response = await testSession
        .get('/api/auth/me')
        .set('Cookie', authCookies);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.user.email).toBe('me@example.com');
      expect(response.body.data.user.name).toBe('Me Test User');
      expect(response.body.data.user).not.toHaveProperty('password');
    });
  });

  describe('POST /api/auth/logout', () => {
    let authCookies: string;

    beforeAll(async () => {
      // Register and get token
      const registerResponse = await testSession
        .post('/api/auth/register')
        .send({
          name: 'Logout Test User',
          email: 'logout@example.com',
          password: 'password123',
        });

      authCookies = registerResponse.headers['set-cookie'];
    });

    test('should require authentication', async () => {
      const response = await testSession.post('/api/auth/logout');

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });

    test('should successfully logout with valid cookie and clear cookie', async () => {
      const response = await testSession
        .post('/api/auth/logout')
        .set('Cookie', authCookies);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.message).toBe('Logged out successfully');

      // Check that cookie is cleared
      expect(response.headers['set-cookie']).toBeInTheDocument();
      const cookieHeader = response.headers['set-cookie'][0];
      expect(cookieHeader).toContain('authToken=;');
    });

    test('should successfully logout with valid Authorization header', async () => {
      const loginResponse = await testSession.post('/api/auth/login').send({
        email: 'logout@example.com',
        password: 'password123',
      });

      const response = await testSession
        .post('/api/auth/logout')
        .set('Authorization', `Bearer ${loginResponse.body.data.token}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.message).toBe('Logged out successfully');
    });
  });
});
