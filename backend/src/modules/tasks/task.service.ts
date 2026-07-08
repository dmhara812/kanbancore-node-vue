import { ProjectStatus, TaskStatus } from '@prisma/client';
import { prisma } from '../../config/prisma.js';
import { BadRequestError, NotFoundError } from '../../shared/errors.js';
import { buildPaginatedResponse, getPagination } from '../../shared/pagination.js';
import { serializeTask } from '../../shared/serializers.js';
import type { CreateTaskInput, ListTasksQuery, UpdateTaskInput } from './task.schemas.js';
import * as repository from './task.repository.js';

export async function createTaskForOwner(ownerId: string, input: CreateTaskInput) {
  const project = await prisma.project.findFirst({
    where: {
      id: input.project_id,
      ownerId,
    },
  });

  if (!project) {
    throw new NotFoundError('Project not found');
  }

  if (project.status === ProjectStatus.archived) {
    throw new BadRequestError('Cannot create tasks in archived projects');
  }

  const task = await repository.createTask(input);
  return serializeTask(task);
}

export async function getTaskForOwner(taskId: string, ownerId: string) {
  const task = await repository.getTaskByIdAndOwner(taskId, ownerId);

  if (!task) {
    throw new NotFoundError('Task not found');
  }

  return task;
}

export async function listTasksForOwner(ownerId: string, query: ListTasksQuery) {
  const pagination = getPagination(query.page, query.size);

  const [items, total] = await Promise.all([
    repository.listTasks(ownerId, query, pagination.skip, pagination.take),
    repository.countTasks(ownerId, query),
  ]);

  return buildPaginatedResponse(
    items.map(serializeTask),
    total,
    pagination.page,
    pagination.size,
  );
}

export async function updateTaskForOwner(taskId: string, ownerId: string, input: UpdateTaskInput) {
  await getTaskForOwner(taskId, ownerId);
  const updated = await repository.updateTask(taskId, input);
  return serializeTask(updated);
}

export async function markTaskAsDoneForOwner(taskId: string, ownerId: string) {
  await getTaskForOwner(taskId, ownerId);
  const updated = await repository.updateTask(taskId, { status: TaskStatus.done });
  return serializeTask(updated);
}

export async function deleteTaskForOwner(taskId: string, ownerId: string) {
  await getTaskForOwner(taskId, ownerId);
  await repository.deleteTask(taskId);
}
