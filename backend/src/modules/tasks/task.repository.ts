import type { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma.js';
import type { CreateTaskInput, ListTasksQuery, UpdateTaskInput } from './task.schemas.js';

function buildTaskWhere(ownerId: string, query: Partial<ListTasksQuery> = {}) {
  const where: Prisma.TaskWhereInput = {
    project: { ownerId },
  };

  if (query.project_id) where.projectId = query.project_id;
  if (query.status) where.status = query.status;
  if (query.priority) where.priority = query.priority;
  if (query.due_before) where.dueDate = { lte: query.due_before };
  if (query.search) where.title = { contains: query.search, mode: 'insensitive' };

  return where;
}

export function createTask(input: CreateTaskInput) {
  return prisma.task.create({
    data: {
      projectId: input.project_id,
      title: input.title,
      description: input.description ?? null,
      priority: input.priority,
      dueDate: input.due_date ?? null,
    },
  });
}

export function getTaskByIdAndOwner(taskId: string, ownerId: string) {
  return prisma.task.findFirst({
    where: {
      id: taskId,
      project: { ownerId },
    },
  });
}

export function listTasks(ownerId: string, query: ListTasksQuery, skip: number, take: number) {
  return prisma.task.findMany({
    where: buildTaskWhere(ownerId, query),
    orderBy: { createdAt: 'desc' },
    skip,
    take,
  });
}

export function countTasks(ownerId: string, query: ListTasksQuery) {
  return prisma.task.count({ where: buildTaskWhere(ownerId, query) });
}

export function updateTask(taskId: string, input: UpdateTaskInput) {
  return prisma.task.update({
    where: { id: taskId },
    data: {
      title: input.title,
      description: input.description,
      status: input.status,
      priority: input.priority,
      dueDate: input.due_date,
    },
  });
}

export function deleteTask(taskId: string) {
  return prisma.task.delete({ where: { id: taskId } });
}
