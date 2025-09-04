import axios, { type AxiosResponse, AxiosError } from 'axios';
import type {
  ApiResponse,
  AuthResponse,
  User,
  TasksResponse,
  Task,
} from './api.types';

const API_BASE_URL = import.meta.env.DEV
  ? import.meta.env.VITE_API_URL
  : './api';

// API Client
const createApiClient = () => {
  const client = axios.create({
    baseURL: API_BASE_URL,
    headers: { 'Content-Type': 'application/json' },
    withCredentials: true,
  });

  // Response interceptor for error handling
  client.interceptors.response.use(
    response => response,
    (error: AxiosError) => {
      if (error.response?.status === 401) {
        localStorage.removeItem('user');
      }
      return Promise.reject(error);
    }
  );

  return client;
};

const api = createApiClient();

const handleApiCall = async <T>(
  apiCall: () => Promise<AxiosResponse<ApiResponse<T>>>
): Promise<ApiResponse<T>> => {
  try {
    const response = await apiCall();
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ApiResponse<T>>;
    return {
      success: false,
      error: {
        code: axiosError.response?.status?.toString() || 'UNKNOWN_ERROR',
        message:
          axiosError.response?.data?.error?.message ||
          'An unexpected error occurred',
      },
    };
  }
};

// Auth API
export const authAPI = {
  register: (data: { name: string; email: string; password: string }) =>
    handleApiCall(() =>
      api.post<ApiResponse<AuthResponse>>('/auth/register', data)
    ),

  login: (data: { email: string; password: string }) =>
    handleApiCall(() =>
      api.post<ApiResponse<AuthResponse>>('/auth/login', data)
    ),

  getCurrentUser: () =>
    handleApiCall(() => api.get<ApiResponse<{ user: User }>>('/auth/me')),

  logout: () =>
    handleApiCall(() =>
      api.post<ApiResponse<{ message: string }>>('/auth/logout')
    ),
};

// Tasks API
export const tasksAPI = {
  getTasks: () =>
    handleApiCall(() => api.get<ApiResponse<TasksResponse>>('/tasks')),

  createTask: (data: { title: string }) =>
    handleApiCall(() => api.post<ApiResponse<{ task: Task }>>('/tasks', data)),

  updateTask: (id: string, data: { completed: boolean }) =>
    handleApiCall(() =>
      api.put<ApiResponse<{ task: Task }>>(`/tasks/${id}`, data)
    ),

  deleteTask: (id: string) =>
    handleApiCall(() =>
      api.delete<ApiResponse<{ message: string }>>(`/tasks/${id}`)
    ),
};

export default api;
