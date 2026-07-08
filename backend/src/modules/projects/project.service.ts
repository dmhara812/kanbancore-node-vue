import { ProjectStatus } from '@prisma/client';
import { buildPaginatedResponse, getPagination } from '../../shared/pagination.js';
import { serializeProject } from '../../shared/serializers.js';
import { NotFoundError } from '../../shared/errors.js';
import type { CreateProjectInput, ListProjectsQuery, UpdateProjectInput } from './project.schemas.js';
import * as repository from './project.repository.js';

export async function createProjectForOwner(ownerId: string, input: CreateProjectInput) {
  const project = await repository.createProject(ownerId, input);
  return serializeProject(project);
}

export async function getProjectForOwner(projectId: string, ownerId: string) {
  const project = await repository.getProjectByIdAndOwner(projectId, ownerId);

  if (!project) {
    throw new NotFoundError('Project not found');
  }

  return project;
}

export async function listProjectsForOwner(ownerId: string, query: ListProjectsQuery) {
  const pagination = getPagination(query.page, query.size);

  const [items, total] = await Promise.all([
    repository.listProjects(ownerId, query, pagination.skip, pagination.take),
    repository.countProjects(ownerId, query),
  ]);

  return buildPaginatedResponse(
    items.map(serializeProject),
    total,
    pagination.page,
    pagination.size,
  );
}

export async function updateProjectForOwner(projectId: string, ownerId: string, input: UpdateProjectInput) {
  await getProjectForOwner(projectId, ownerId);
  const updated = await repository.updateProject(projectId, input);
  return serializeProject(updated);
}

export async function archiveProjectForOwner(projectId: string, ownerId: string) {
  await getProjectForOwner(projectId, ownerId);
  const updated = await repository.updateProject(projectId, { status: ProjectStatus.archived });
  return serializeProject(updated);
}

export async function deleteProjectForOwner(projectId: string, ownerId: string) {
  await getProjectForOwner(projectId, ownerId);
  await repository.deleteProject(projectId);
}
