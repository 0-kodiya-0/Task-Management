import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Task {
  _id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: any;
  };
}

export interface AuthResponse {
  user: User;
  token: string;
  message: string;
}

export interface TasksResponse {
  tasks: Task[];
  count: number;
}

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important: include cookies in requests
});

// Response interceptor to handle errors
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Clear local storage and redirect to login
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data: { name: string; email: string; password: string }) =>
    api.post<ApiResponse<AuthResponse>>('/auth/register', data),

  login: (data: { email: string; password: string }) =>
    api.post<ApiResponse<AuthResponse>>('/auth/login', data),

  getCurrentUser: () => api.get<ApiResponse<{ user: User }>>('/auth/me'),

  logout: () => api.post<ApiResponse<{ message: string }>>('/auth/logout'),
};

export const tasksAPI = {
  getTasks: () => api.get<ApiResponse<TasksResponse>>('/tasks'),

  createTask: (data: { title: string }) =>
    api.post<ApiResponse<{ task: Task }>>('/tasks', data),

  updateTask: (id: string, data: { completed: boolean }) =>
    api.put<ApiResponse<{ task: Task }>>(`/tasks/${id}`, data),

  deleteTask: (id: string) =>
    api.delete<ApiResponse<{ message: string }>>(`/tasks/${id}`),
};

export default api;
