import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth.js';
import { asyncHandler } from '../../shared/async-handler.js';
import { validate } from '../../middlewares/validate.js';
import {
  createTask,
  deleteTask,
  getTask,
  listTasks,
  markTaskAsDone,
  updateTask,
} from './task.controller.js';
import { createTaskSchema, listTasksSchema, taskIdParams, updateTaskSchema } from './task.schemas.js';

export const taskRouter = Router();

taskRouter.use(requireAuth);
taskRouter.post('', validate(createTaskSchema), asyncHandler(createTask));
taskRouter.get('', validate(listTasksSchema), asyncHandler(listTasks));
taskRouter.get('/:taskId', validate(taskIdParams), asyncHandler(getTask));
taskRouter.patch('/:taskId', validate(updateTaskSchema), asyncHandler(updateTask));
taskRouter.patch('/:taskId/done', validate(taskIdParams), asyncHandler(markTaskAsDone));
taskRouter.delete('/:taskId', validate(taskIdParams), asyncHandler(deleteTask));
