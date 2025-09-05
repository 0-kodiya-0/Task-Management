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
      className="mb-8 bg-white border border-gray-200"
      data-testid="add-task-form"
    >
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-gray-900">
          Add Task
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <form onSubmit={handleSubmit(handleFormSubmit)} className="flex gap-3">
          <div className="flex-1">
            <Input
              {...register('title')}
              placeholder="What needs to be done?"
              className={`h-10 ${errors.title ? 'border-red-300' : ''}`}
              data-testid="task-input"
            />
            {errors.title && (
              <ErrorMessage
                message={errors.title?.message || 'UNKNOWN ERROR'}
                className="text-red-600 text-xs mt-2"
              />
            )}
          </div>
          <Button
            type="submit"
            className="bg-gray-900 hover:bg-gray-800 text-white h-10 px-6"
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
