import type { Request, Response } from 'express';
import { serializeTask } from '../../shared/serializers.js';
import {
  createTaskForOwner,
  deleteTaskForOwner,
  getTaskForOwner,
  listTasksForOwner,
  markTaskAsDoneForOwner,
  updateTaskForOwner,
} from './task.service.js';

export async function createTask(req: Request, res: Response) {
  const task = await createTaskForOwner(req.user!.id, req.body);
  return res.status(201).json(task);
}

export async function listTasks(req: Request, res: Response) {
  const tasks = await listTasksForOwner(req.user!.id, req.query as never);
  return res.json(tasks);
}

export async function getTask(req: Request, res: Response) {
  const task = await getTaskForOwner(req.params.taskId, req.user!.id);
  return res.json(serializeTask(task));
}

export async function updateTask(req: Request, res: Response) {
  const task = await updateTaskForOwner(req.params.taskId, req.user!.id, req.body);
  return res.json(task);
}

export async function markTaskAsDone(req: Request, res: Response) {
  const task = await markTaskAsDoneForOwner(req.params.taskId, req.user!.id);
  return res.json(task);
}

export async function deleteTask(req: Request, res: Response) {
  await deleteTaskForOwner(req.params.taskId, req.user!.id);
  return res.status(204).send();
}
