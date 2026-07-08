export type UserShape = {
  id: string;
  name: string;
  email: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type ProjectShape = {
  id: string;
  ownerId: string;
  name: string;
  description: string | null;
  status: string;
  createdAt: Date;
  updatedAt: Date;
};

export type TaskShape = {
  id: string;
  projectId: string;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  dueDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export function serializeUser(user: UserShape) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    is_active: user.isActive,
    created_at: user.createdAt,
    updated_at: user.updatedAt,
  };
}

export function serializeProject(project: ProjectShape) {
  return {
    id: project.id,
    owner_id: project.ownerId,
    name: project.name,
    description: project.description,
    status: project.status,
    created_at: project.createdAt,
    updated_at: project.updatedAt,
  };
}

export function serializeTask(task: TaskShape) {
  return {
    id: task.id,
    project_id: task.projectId,
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    due_date: task.dueDate?.toISOString().slice(0, 10) ?? null,
    created_at: task.createdAt,
    updated_at: task.updatedAt,
  };
}
