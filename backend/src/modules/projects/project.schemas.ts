import { ProjectStatus } from '@prisma/client';
import { z } from 'zod';

export const projectIdParams = z.object({
  params: z.object({
    projectId: z.string().uuid(),
  }),
});

export const createProjectSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(160),
    description: z.string().max(2000).nullable().optional(),
  }),
});

export const updateProjectSchema = projectIdParams.extend({
  body: z.object({
    name: z.string().min(2).max(160).optional(),
    description: z.string().max(2000).nullable().optional(),
    status: z.nativeEnum(ProjectStatus).optional(),
  }),
});

export const listProjectsSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    size: z.coerce.number().int().min(1).max(100).default(20),
    status: z.nativeEnum(ProjectStatus).optional(),
    search: z.string().min(1).max(160).optional(),
  }),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>['body'];
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>['body'];
export type ListProjectsQuery = z.infer<typeof listProjectsSchema>['query'];
