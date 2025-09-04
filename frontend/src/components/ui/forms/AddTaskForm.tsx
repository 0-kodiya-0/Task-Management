import React from 'react';
import { Plus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/shadcn.ui/button';
import { Input } from '@/components/shadcn.ui/input';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/shadcn.ui/card';
import { taskSchema, type TaskFormData } from '@/lib/validation';
import { ErrorMessage } from '../common/ErrorMessage';

export const AddTaskForm: React.FC<{
  onSubmit: (data: TaskFormData) => void;
}> = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
  });

  const handleFormSubmit = (data: TaskFormData) => {
    onSubmit(data);
    reset();
  };

  return (
    <Card
      className="mb-8 bg-gradient-to-r from-green-50/50 to-emerald-50/50 backdrop-blur-sm border-0 shadow-sm"
      data-testid="add-task-form"
    >
      <CardHeader>
        <CardTitle className="text-gray-800">Add New Task</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="flex gap-3">
          <div className="flex-1">
            <Input
              {...register('title')}
              placeholder="What needs to be done?"
              className={`rounded-xl border-gray-200/60 bg-white/70 backdrop-blur-sm ${
                errors.title ? 'border-red-300' : ''
              }`}
              data-testid="task-input"
            />
            {errors.title && (
              <ErrorMessage
                message={errors.title?.message || 'UNKNOWN ERROR'}
                className="text-red-600 text-sm mt-1 bg-red-50/70 rounded-lg p-2"
              />
            )}
          </div>
          <Button
            type="submit"
            className="rounded-xl px-6"
            data-testid="add-task-button"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
