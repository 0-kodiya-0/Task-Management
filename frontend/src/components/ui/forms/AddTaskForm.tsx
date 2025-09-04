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
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Add New Task</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="flex gap-2">
          <div className="flex-1">
            <Input
              {...register('title')}
              placeholder="What needs to be done?"
              className={errors.title ? 'border-red-500' : ''}
            />
            {errors.title && (
              <ErrorMessage
                message={errors.title?.message || 'UNKNOWN ERROR'}
                className="text-red-600 text-sm mt-1"
              />
            )}
          </div>
          <Button type="submit">
            <Plus className="h-4 w-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
