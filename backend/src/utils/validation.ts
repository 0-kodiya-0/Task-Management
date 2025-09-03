import { z } from 'zod';

export const registerSchema = z.object({
  name: z
    .string('Name must be a string')
    .min(1, 'Name is required')
    .max(50, 'Name cannot exceed 50 characters')
    .trim(),
  email: z.string().email('Invalid email format').toLowerCase(),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(128, 'Password cannot exceed 128 characters'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email format').toLowerCase(),
  password: z.string().min(1, 'Password is required'),
});

export const taskSchema = z.object({
  title: z
    .string('Task title must be a string')
    .min(1, 'Task title is required')
    .max(200, 'Task title cannot exceed 200 characters')
    .trim(),
});

export const updateTaskSchema = z.object({
  completed: z.boolean(`Task complete must be either true or false`),
});
