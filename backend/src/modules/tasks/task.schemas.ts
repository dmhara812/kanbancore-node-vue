import { TaskPriority, TaskStatus } from '@prisma/client';
import { z } from 'zod';

const nullableDate = z.preprocess((value) => {
  if (value === '' || value === null || value === undefined) return null;
  return new Date(String(value));
}, z.date().nullable());

export const taskIdParams = z.object({
  params: z.object({
    taskId: z.string().uuid(),
  }),
});

export const createTaskSchema = z.object({
  body: z.object({
    project_id: z.string().uuid(),
    title: z.string().min(2).max(180),
    description: z.string().max(3000).nullable().optional(),
    priority: z.nativeEnum(TaskPriority).default(TaskPriority.medium),
    due_date: nullableDate.optional(),
  }),
});

export const updateTaskSchema = taskIdParams.extend({
  body: z.object({
    title: z.string().min(2).max(180).optional(),
    description: z.string().max(3000).nullable().optional(),
    status: z.nativeEnum(TaskStatus).optional(),
    priority: z.nativeEnum(TaskPriority).optional(),
    due_date: nullableDate.optional(),
  }),
});

export const listTasksSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    size: z.coerce.number().int().min(1).max(100).default(20),
    project_id: z.string().uuid().optional(),
    status: z.nativeEnum(TaskStatus).optional(),
    priority: z.nativeEnum(TaskPriority).optional(),
    due_before: z.preprocess((value) => value ? new Date(String(value)) : undefined, z.date().optional()),
    search: z.string().min(1).max(180).optional(),
  }),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>['body'];
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>['body'];
export type ListTasksQuery = z.infer<typeof listTasksSchema>['query'];
