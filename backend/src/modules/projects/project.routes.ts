import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth.js';
import { asyncHandler } from '../../shared/async-handler.js';
import { validate } from '../../middlewares/validate.js';
import {
  archiveProject,
  createProject,
  deleteProject,
  getProject,
  listProjects,
  updateProject,
} from './project.controller.js';
import {
  createProjectSchema,
  listProjectsSchema,
  projectIdParams,
  updateProjectSchema,
} from './project.schemas.js';

export const projectRouter = Router();

projectRouter.use(requireAuth);
projectRouter.post('', validate(createProjectSchema), asyncHandler(createProject));
projectRouter.get('', validate(listProjectsSchema), asyncHandler(listProjects));
projectRouter.get('/:projectId', validate(projectIdParams), asyncHandler(getProject));
projectRouter.patch('/:projectId', validate(updateProjectSchema), asyncHandler(updateProject));
projectRouter.patch('/:projectId/archive', validate(projectIdParams), asyncHandler(archiveProject));
projectRouter.delete('/:projectId', validate(projectIdParams), asyncHandler(deleteProject));
