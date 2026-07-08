import { defineStore } from 'pinia';
import { ref } from 'vue';
import { api } from '../services/api';
import type { PaginatedResponse, Project, Task, TaskPriority, TaskStatus } from '../types';

export const useKanbanStore = defineStore('kanban', () => {
  const projects = ref<Project[]>([]);
  const tasks = ref<Task[]>([]);
  const selectedProjectId = ref<string | null>(null);
  const loading = ref(false);

  async function fetchProjects() {
    loading.value = true;
    try {
      const response = await api.get<PaginatedResponse<Project>>('/projects', {
        params: { page: 1, size: 100 },
      });
      projects.value = response.data.items;
      if (!selectedProjectId.value && projects.value.length) {
        selectedProjectId.value = projects.value[0].id;
      }
    } finally {
      loading.value = false;
    }
  }

  async function createProject(payload: { name: string; description?: string }) {
    await api.post('/projects', payload);
    await fetchProjects();
  }

  async function archiveProject(projectId: string) {
    await api.patch(`/projects/${projectId}/archive`);
    await fetchProjects();
    await fetchTasks();
  }

  async function fetchTasks() {
    loading.value = true;
    try {
      const response = await api.get<PaginatedResponse<Task>>('/tasks', {
        params: {
          page: 1,
          size: 100,
          project_id: selectedProjectId.value || undefined,
        },
      });
      tasks.value = response.data.items;
    } finally {
      loading.value = false;
    }
  }

  async function createTask(payload: {
    project_id: string;
    title: string;
    description?: string;
    priority: TaskPriority;
    due_date?: string;
  }) {
    await api.post('/tasks', payload);
    await fetchTasks();
  }

  async function updateTaskStatus(task: Task, status: TaskStatus) {
    await api.patch(`/tasks/${task.id}`, { status });
    await fetchTasks();
  }

  async function markDone(task: Task) {
    await api.patch(`/tasks/${task.id}/done`);
    await fetchTasks();
  }

  async function deleteTask(task: Task) {
    await api.delete(`/tasks/${task.id}`);
    await fetchTasks();
  }

  return {
    projects,
    tasks,
    selectedProjectId,
    loading,
    fetchProjects,
    createProject,
    archiveProject,
    fetchTasks,
    createTask,
    updateTaskStatus,
    markDone,
    deleteTask,
  };
});
