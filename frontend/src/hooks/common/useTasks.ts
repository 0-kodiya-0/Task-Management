import { useState, useEffect, useCallback } from 'react';
import { tasksAPI } from '@/services/api';
import type { Task } from '@/services/api.types';
import type { TaskFormData } from '@/lib/validation';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');

  const fetchTasks = useCallback(async () => {
    setError('');
    const response = await tasksAPI.getTasks();

    if (response.success && response.data) {
      setTasks(response.data.tasks);
    } else {
      setError(response.error?.message || 'Failed to fetch tasks');
    }

    setIsLoading(false);
  }, []);

  const addTask = useCallback(
    async (data: TaskFormData) => {
      setError('');
      const response = await tasksAPI.createTask({ title: data.title });

      if (response.success && response.data) {
        setTasks([response.data.task, ...tasks]);
      } else {
        setError(response.error?.message || 'Failed to create task');
      }
    },
    [tasks]
  );

  const toggleTask = useCallback(
    async (id: string, completed: boolean) => {
      setError('');
      const response = await tasksAPI.updateTask(id, { completed });

      if (response.success && response.data) {
        setTasks(
          tasks.map(task => (task._id === id ? response.data!.task : task))
        );
      } else {
        setError(response.error?.message || 'Failed to update task');
      }
    },
    [tasks]
  );

  const deleteTask = useCallback(
    async (id: string) => {
      setError('');
      const response = await tasksAPI.deleteTask(id);

      if (response.success) {
        setTasks(tasks.filter(task => task._id !== id));
      } else {
        setError(response.error?.message || 'Failed to delete task');
      }
    },
    [tasks]
  );

  useEffect(() => {
    fetchTasks();
  }, []);

  return {
    tasks,
    isLoading,
    error,
    addTask,
    toggleTask,
    deleteTask,
  };
};
