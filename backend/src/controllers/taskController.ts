import type { Response, NextFunction } from 'express';
import { TaskService } from '../services/taskService.ts';
import { asyncHandler } from '../utils/responseHandlers.ts';
import { JsonSuccess } from '../utils/responseHandlers.ts';
import type { AuthRequest } from '../middleware/auth.ts';

export const getTasks = asyncHandler(
  async (req: AuthRequest, _res: Response, next: NextFunction) => {
    const userId = req.user!.id;

    const result = await TaskService.getTasks(userId);

    next(new JsonSuccess({ data: result }));
  }
);

export const createTask = asyncHandler(
  async (req: AuthRequest, _res: Response, next: NextFunction) => {
    const userId = req.user!.id;
    const { title } = req.body;

    const result = await TaskService.createTask(userId, { title });

    next(
      new JsonSuccess(
        {
          message: 'Task created successfully',
          data: result,
        },
        201
      )
    );
  }
);

export const updateTask = asyncHandler(
  async (req: AuthRequest, _res: Response, next: NextFunction) => {
    const userId = req.user!.id;
    const { id } = req.params;
    const { completed } = req.body;

    const result = await TaskService.updateTask(userId, id, { completed });

    next(
      new JsonSuccess({
        message: 'Task updated successfully',
        data: result,
      })
    );
  }
);

export const deleteTask = asyncHandler(
  async (req: AuthRequest, _res: Response, next: NextFunction) => {
    const userId = req.user!.id;
    const { id } = req.params;

    const result = await TaskService.deleteTask(userId, id);

    next(new JsonSuccess(result));
  }
);
