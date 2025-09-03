import {
  describe,
  test,
  expect,
  beforeAll,
  afterAll,
  beforeEach,
} from 'vitest';
import { startServer } from '../src/index.ts';
import testBase from './testBase.ts';
import type { Server } from 'http';
import { initializeDB } from '../src/config/database.config.ts';
import { processCleanup } from '../src/utils/processCleanup.ts';
import TestAgent from 'supertest/lib/agent';

describe('Task API', () => {
  let testSession: TestAgent;
  let app: Server;
  let authToken: string;

  // Setup and teardown
  beforeAll(async () => {
    app = await startServer();

    await initializeDB();

    testSession = testBase.createSuperTestSession(app);
    await testBase.resetDatabase();

    await testBase.seedDatabase();

    // Create and authenticate a user for task tests
    const registerResponse = await testSession.post('/api/auth/register').send({
      name: 'Task Test User',
      email: 'tasks@example.com',
      password: 'password123',
    });

    authToken = registerResponse.body.data.token;
  });

  afterAll(async () => {
    await processCleanup.cleanup();
  });

  describe('Authentication Requirements', () => {
    test('should require authentication for all task endpoints', async () => {
      const endpoints = [
        { method: 'get', path: '/api/tasks' },
        { method: 'post', path: '/api/tasks' },
        { method: 'put', path: '/api/tasks/123' },
        { method: 'delete', path: '/api/tasks/123' },
      ];

      for (const endpoint of endpoints) {
        const response = await testSession[endpoint.method](endpoint.path);

        expect(response.status).toBe(401);
        expect(response.body.success).toBe(false);
      }
    });
  });

  describe('GET /api/tasks', () => {
    beforeEach(async () => {
      await testBase.resetDatabase(false, { user: false, task: true });
    });

    test('should return empty list when user has no tasks', async () => {
      const response = await testSession
        .get('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.tasks).toEqual([]);
      expect(response.body.data.count).toBe(0);
    });

    test('should return user tasks when they exist', async () => {
      // Create some tasks first
      await testSession
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'Task 1' });

      await testSession
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'Task 2' });

      const response = await testSession
        .get('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.tasks).toHaveLength(2);
      expect(response.body.data.count).toBe(2);
      expect(response.body.data.tasks[0].title).toBe('Task 2'); // Most recent first
      expect(response.body.data.tasks[1].title).toBe('Task 1');
    });

    test('should only return tasks for the authenticated user', async () => {
      // Create another user
      const otherUserResponse = await testSession
        .post('/api/auth/register')
        .send({
          name: 'Other User',
          email: 'other@example.com',
          password: 'password123',
        });

      const otherToken = otherUserResponse.body.data.token;

      // Create task for original user
      await testSession
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'User 1 Task' });

      // Create task for other user
      await testSession
        .post('/api/tasks')
        .set('Authorization', `Bearer ${otherToken}`)
        .send({ title: 'User 2 Task' });

      // Check that each user only sees their own tasks
      const user1Response = await testSession
        .get('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`);

      const user2Response = await testSession
        .get('/api/tasks')
        .set('Authorization', `Bearer ${otherToken}`);

      expect(user1Response.body.data.tasks).toHaveLength(1);
      expect(user1Response.body.data.tasks[0].title).toBe('User 1 Task');

      expect(user2Response.body.data.tasks).toHaveLength(1);
      expect(user2Response.body.data.tasks[0].title).toBe('User 2 Task');
    });
  });

  describe('POST /api/tasks', () => {
    test('should handle invalid task data', async () => {
      const testCases = [
        {
          taskData: { title: '' },
          expectedError: 'task title is required',
        },
        {
          taskData: { title: 'x'.repeat(201) },
          expectedError: 'cannot exceed 200 characters',
        },
        {
          taskData: {},
          expectedError: 'task title must be a string',
        },
      ];

      for (const testCase of testCases) {
        const response = await testSession
          .post('/api/tasks')
          .set('Authorization', `Bearer ${authToken}`)
          .send(testCase.taskData);

        expect(response.status).toBe(400);
        expect(JSON.stringify(response.body).toLowerCase()).toContain(
          testCase.expectedError
        );
      }
    });

    test('should successfully create a task', async () => {
      const response = await testSession
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'New Task' });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.task.title).toBe('New Task');
      expect(response.body.data.task.completed).toBe(false);
      expect(response.body.data.task).toHaveProperty('_id');
      expect(response.body.data.task).toHaveProperty('createdAt');
    });

    test('should trim whitespace from task title', async () => {
      const response = await testSession
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: '  Trimmed Task  ' });

      expect(response.status).toBe(201);
      expect(response.body.data.task.title).toBe('Trimmed Task');
    });
  });

  describe('PUT /api/tasks/:id', () => {
    let taskId: string;

    beforeAll(async () => {
      // Create a task for update tests
      const createResponse = await testSession
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'Task to Update' });

      taskId = createResponse.body.data.task._id;
    });

    test('should handle invalid task ID format', async () => {
      const response = await testSession
        .put('/api/tasks/invalid-id')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ completed: true });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.error.message.toLowerCase()).toContain('invalid');
    });

    test('should handle non-existent task', async () => {
      const fakeId = '507f1f77bcf86cd799439011'; // Valid ObjectId format
      const response = await testSession
        .put(`/api/tasks/${fakeId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ completed: true });

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
      expect(response.body.error.message.toLowerCase()).toContain('not found');
    });

    test('should handle invalid update data', async () => {
      const testCases = [
        {
          updateData: { completed: 'invalid' },
          expectedError: 'task complete must be either true or false',
        },
        {
          updateData: {},
          expectedError: 'task complete must be either true or false',
        },
      ];

      for (const testCase of testCases) {
        const response = await testSession
          .put(`/api/tasks/${taskId}`)
          .set('Authorization', `Bearer ${authToken}`)
          .send(testCase.updateData);

        expect(response.status).toBe(400);
        expect(JSON.stringify(response.body).toLowerCase()).toContain(
          testCase.expectedError
        );
      }
    });

    test('should successfully update task completion status', async () => {
      const response = await testSession
        .put(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ completed: true });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.task.completed).toBe(true);
      expect(response.body.data.task._id).toBe(taskId);
    });

    test('should prevent updating other users tasks', async () => {
      // Create another user
      const otherUserResponse = await testSession
        .post('/api/auth/register')
        .send({
          name: 'Other User 2',
          email: 'other2@example.com',
          password: 'password123',
        });

      const otherToken = otherUserResponse.body.data.token;

      const response = await testSession
        .put(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${otherToken}`)
        .send({ completed: true });

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    let taskId: string;

    beforeAll(async () => {
      await testBase.resetDatabase(false, { user: false, task: true });
      // Create a task for delete tests
      const createResponse = await testSession
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'Task to Delete' });

      taskId = createResponse.body.data.task._id;
    });

    test('should handle invalid task ID format', async () => {
      const response = await testSession
        .delete('/api/tasks/invalid-id')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    test('should handle non-existent task', async () => {
      const fakeId = '507f1f77bcf86cd799439012';
      const response = await testSession
        .delete(`/api/tasks/${fakeId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });

    test('should successfully delete task', async () => {
      const response = await testSession
        .delete(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.message).toBe('Task deleted successfully');

      // Verify task is actually deleted
      const getResponse = await testSession
        .get('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`);

      expect(getResponse.body.data.tasks).toHaveLength(0);
    });

    test('should prevent deleting other users tasks', async () => {
      // Create another user and task
      const otherUserResponse = await testSession
        .post('/api/auth/register')
        .send({
          name: 'Other User 3',
          email: 'other3@example.com',
          password: 'password123',
        });

      const otherToken = otherUserResponse.body.data.token;

      const taskResponse = await testSession
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'Protected Task' });

      const protectedTaskId = taskResponse.body.data.task._id;

      const response = await testSession
        .delete(`/api/tasks/${protectedTaskId}`)
        .set('Authorization', `Bearer ${otherToken}`);

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });
});
