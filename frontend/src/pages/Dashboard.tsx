import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTasks } from '@/hooks/common/useTasks';
import { LoadingSpinner } from '@/components/ui/common/LoadingSpinner';
import { Header } from '@/components/ui/dashboard/Header';
import { TaskStats } from '@/components/ui/dashboard/TaskStats';
import { AddTaskForm } from '@/components/ui/forms/AddTaskForm';
import { ErrorMessage } from '@/components/ui/common/ErrorMessage';
import { TasksList } from '@/components/ui/dashboard/TasksList';

export const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { tasks, isLoading, error, addTask, toggleTask, deleteTask } =
    useTasks();

  if (isLoading) {
    return <LoadingSpinner message="Loading tasks..." />;
  }

  const completedTasks = tasks.filter(task => task.completed).length;

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-50/50 via-slate-50 to-indigo-50/50"
      data-testid="dashboard"
    >
      <Header userName={user?.name || 'User'} onLogout={logout} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <TaskStats totalTasks={tasks.length} completedTasks={completedTasks} />
        <AddTaskForm onSubmit={addTask} />
        {error && (
          <ErrorMessage
            message={error}
            className="mb-6 bg-red-50/80 text-red-700 p-4 rounded-xl backdrop-blur-sm border border-red-100"
          />
        )}
        <TasksList
          tasks={tasks}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
        />
      </main>
    </div>
  );
};
