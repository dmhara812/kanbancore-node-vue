import type { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma.js';
import type { CreateProjectInput, ListProjectsQuery, UpdateProjectInput } from './project.schemas.js';

function buildProjectWhere(ownerId: string, query: Partial<ListProjectsQuery> = {}) {
  const where: Prisma.ProjectWhereInput = { ownerId };

  if (query.status) {
    where.status = query.status;
  }

  if (query.search) {
    where.name = { contains: query.search, mode: 'insensitive' };
  }

  return where;
}

export function createProject(ownerId: string, input: CreateProjectInput) {
  return prisma.project.create({
    data: {
      ownerId,
      name: input.name,
      description: input.description ?? null,
    },
  });
}

export function getProjectByIdAndOwner(projectId: string, ownerId: string) {
  return prisma.project.findFirst({
    where: {
      id: projectId,
      ownerId,
    },
  });
}

export function listProjects(ownerId: string, query: ListProjectsQuery, skip: number, take: number) {
  return prisma.project.findMany({
    where: buildProjectWhere(ownerId, query),
    orderBy: { createdAt: 'desc' },
    skip,
    take,
  });
}

export function countProjects(ownerId: string, query: ListProjectsQuery) {
  return prisma.project.count({ where: buildProjectWhere(ownerId, query) });
}

export function updateProject(projectId: string, input: UpdateProjectInput) {
  return prisma.project.update({
    where: { id: projectId },
    data: {
      name: input.name,
      description: input.description,
      status: input.status,
    },
  });
}

export function deleteProject(projectId: string) {
  return prisma.project.delete({ where: { id: projectId } });
}
