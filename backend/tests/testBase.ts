import supertest from 'supertest';
import { IUser, User } from '../src/models/User.ts';
import { Task } from '../src/models/Task.ts';
import { Server } from 'http';
import mongoose from 'mongoose';

// Set up test environment
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'testEnvironmentJwtSecretKey';
process.env.USE_MEMORY_DB = 'true';
process.env.FRONTEND_URL = 'http://localhost:3000';

const createSuperTestSession = (app: Server) => {
  return supertest(app);
};

async function resetDatabase(
  drop: boolean = true,
  resetDB: { user: boolean; task: boolean } = {
    user: true,
    task: true,
  }
) {
  try {
    // Clear all collections
    if (resetDB.user) {
      await User.deleteMany({});
    }
    if (resetDB.task) {
      await Task.deleteMany({});
    }

    // Reset any auto-increment counters if needed
    if (drop) {
      await mongoose.connection.db.dropDatabase();
    }
  } catch (err) {
    console.error('Database reset error:', err);
    throw err;
  }
}

async function seedDatabase() {
  try {
    // Create test users
    const testUsers = [
      {
        name: 'Test User 1',
        email: 'test1@example.com',
        password: 'password123',
      },
      {
        name: 'Test User 2',
        email: 'test2@example.com',
        password: 'password123',
      },
    ];

    const createdUsers: IUser[] = [];
    for (const userData of testUsers) {
      const user = new User(userData);
      await user.save();
      createdUsers.push(user.toJSON());
    }

    // Create test tasks for first user
    const testTasks = [
      {
        title: 'Complete project',
        completed: false,
        userId: createdUsers[0]._id,
      },
      {
        title: 'Review code',
        completed: true,
        userId: createdUsers[0]._id,
      },
      {
        title: 'Write tests',
        completed: false,
        userId: createdUsers[0]._id,
      },
    ];

    for (const taskData of testTasks) {
      const task = new Task(taskData);
      await task.save();
    }

    return { users: createdUsers };
  } catch (err) {
    console.error('Database seed error:', err);
    throw err;
  }
}

export default {
  createSuperTestSession,
  resetDatabase,
  seedDatabase,
};
