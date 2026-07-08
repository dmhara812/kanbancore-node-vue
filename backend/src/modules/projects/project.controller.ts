import type { Request, Response } from 'express';
import {
  archiveProjectForOwner,
  createProjectForOwner,
  deleteProjectForOwner,
  getProjectForOwner,
  listProjectsForOwner,
  updateProjectForOwner,
} from './project.service.js';
import { serializeProject } from '../../shared/serializers.js';

export async function createProject(req: Request, res: Response) {
  const project = await createProjectForOwner(req.user!.id, req.body);
  return res.status(201).json(project);
}

export async function listProjects(req: Request, res: Response) {
  const projects = await listProjectsForOwner(req.user!.id, req.query as never);
  return res.json(projects);
}

export async function getProject(req: Request, res: Response) {
  const project = await getProjectForOwner(req.params.projectId, req.user!.id);
  return res.json(serializeProject(project));
}

export async function updateProject(req: Request, res: Response) {
  const project = await updateProjectForOwner(req.params.projectId, req.user!.id, req.body);
  return res.json(project);
}

export async function archiveProject(req: Request, res: Response) {
  const project = await archiveProjectForOwner(req.params.projectId, req.user!.id);
  return res.json(project);
}

export async function deleteProject(req: Request, res: Response) {
  await deleteProjectForOwner(req.params.projectId, req.user!.id);
  return res.status(204).send();
}
