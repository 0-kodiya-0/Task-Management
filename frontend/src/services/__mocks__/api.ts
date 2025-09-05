import { vi } from 'vitest';

export const authAPI = {
  register: vi.fn().mockResolvedValue({ success: true }),
  login: vi.fn().mockResolvedValue({ success: true }),
  getCurrentUser: vi.fn().mockResolvedValue({ success: false }),
  logout: vi.fn().mockResolvedValue({ success: true }),
};

export const tasksAPI = {
  getTasks: vi.fn().mockResolvedValue({ success: true, data: { tasks: [] } }),
  createTask: vi.fn().mockResolvedValue({ success: true }),
  updateTask: vi.fn().mockResolvedValue({ success: true }),
  deleteTask: vi.fn().mockResolvedValue({ success: true }),
};
