import { Task } from '../models/Task.ts';
import { NotFoundError, ValidationError } from '../utils/responseHandlers.ts';
import mongoose from 'mongoose';

export class TaskService {
  static async getTasks(userId: string) {
    const tasks = await Task.find({ userId }).sort({ createdAt: -1 });

    return {
      tasks,
      count: tasks.length,
    };
  }

  static async createTask(userId: string, taskData: { title: string }) {
    const task = new Task({
      title: taskData.title,
      userId: userId,
    });

    await task.save();

    return { task };
  }

  static async updateTask(
    userId: string,
    taskId: string,
    updateData: { completed: boolean }
  ) {
    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      throw new ValidationError('Invalid task ID format');
    }

    const task = await Task.findOneAndUpdate(
      { _id: taskId, userId },
      { completed: updateData.completed },
      { new: true }
    );

    if (!task) {
      throw new NotFoundError('Task not found');
    }

    return { task };
  }

  static async deleteTask(userId: string, taskId: string) {
    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      throw new ValidationError('Invalid task ID format');
    }

    const task = await Task.findOneAndDelete({
      _id: taskId,
      userId,
    });

    if (!task) {
      throw new NotFoundError('Task not found');
    }

    return { message: 'Task deleted successfully' };
  }
}
