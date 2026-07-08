<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { useKanbanStore } from '../stores/kanban';
import type { TaskStatus } from '../types';

const router = useRouter();
const auth = useAuthStore();
const kanban = useKanbanStore();

const projectName = ref('');
const projectDescription = ref('');
const taskTitle = ref('');
const taskDescription = ref('');
const taskPriority = ref<'low' | 'medium' | 'high'>('medium');
const taskDueDate = ref('');

const selectedProject = computed(() => kanban.projects.find((project) => project.id === kanban.selectedProjectId));
const columns: { title: string; status: TaskStatus }[] = [
  { title: 'A fazer', status: 'todo' },
  { title: 'Em andamento', status: 'in_progress' },
  { title: 'Concluídas', status: 'done' },
];

function tasksByStatus(status: TaskStatus) {
  return kanban.tasks.filter((task) => task.status === status);
}

async function createProject() {
  if (!projectName.value.trim()) return;

  await kanban.createProject({
    name: projectName.value,
    description: projectDescription.value || undefined,
  });

  projectName.value = '';
  projectDescription.value = '';
}

async function createTask() {
  if (!kanban.selectedProjectId || !taskTitle.value.trim()) return;

  await kanban.createTask({
    project_id: kanban.selectedProjectId,
    title: taskTitle.value,
    description: taskDescription.value || undefined,
    priority: taskPriority.value,
    due_date: taskDueDate.value || undefined,
  });

  taskTitle.value = '';
  taskDescription.value = '';
  taskPriority.value = 'medium';
  taskDueDate.value = '';
}

function logout() {
  auth.logout();
  router.push('/login');
}

watch(() => kanban.selectedProjectId, () => kanban.fetchTasks());

onMounted(async () => {
  await auth.fetchMe();
  await kanban.fetchProjects();
  await kanban.fetchTasks();
});
</script>

<template>
  <main class="app-shell">
    <aside class="sidebar">
      <div>
        <p class="eyebrow">KanbanCore</p>
        <h1>Projetos</h1>
        <p class="muted">{{ auth.user?.name }}</p>
      </div>

      <form class="mini-form" @submit.prevent="createProject">
        <input v-model="projectName" placeholder="Novo projeto" />
        <textarea v-model="projectDescription" placeholder="Descrição opcional" rows="3" />
        <button type="submit">Criar projeto</button>
      </form>

      <div class="project-list">
        <button
          v-for="project in kanban.projects"
          :key="project.id"
          class="project-item"
          :class="{ active: project.id === kanban.selectedProjectId }"
          type="button"
          @click="kanban.selectedProjectId = project.id"
        >
          <span>{{ project.name }}</span>
          <small>{{ project.status }}</small>
        </button>
      </div>

      <button class="ghost" type="button" @click="logout">Sair</button>
    </aside>

    <section class="content">
      <header class="topbar">
        <div>
          <p class="eyebrow">Dashboard</p>
          <h2>{{ selectedProject?.name ?? 'Nenhum projeto selecionado' }}</h2>
          <p class="muted">{{ selectedProject?.description ?? 'Crie ou selecione um projeto para começar.' }}</p>
        </div>
        <button
          v-if="selectedProject && selectedProject.status === 'active'"
          class="ghost"
          type="button"
          @click="kanban.archiveProject(selectedProject.id)"
        >
          Arquivar projeto
        </button>
      </header>

      <form v-if="selectedProject?.status === 'active'" class="card task-form" @submit.prevent="createTask">
        <input v-model="taskTitle" placeholder="Nova tarefa" required />
        <input v-model="taskDescription" placeholder="Descrição opcional" />
        <select v-model="taskPriority">
          <option value="low">Baixa</option>
          <option value="medium">Média</option>
          <option value="high">Alta</option>
        </select>
        <input v-model="taskDueDate" type="date" />
        <button type="submit">Criar tarefa</button>
      </form>

      <div class="board">
        <section v-for="column in columns" :key="column.status" class="column">
          <h3>{{ column.title }}</h3>

          <article v-for="task in tasksByStatus(column.status)" :key="task.id" class="card task-card">
            <div>
              <strong>{{ task.title }}</strong>
              <p v-if="task.description" class="muted">{{ task.description }}</p>
            </div>
            <div class="task-meta">
              <span>{{ task.priority }}</span>
              <span v-if="task.due_date">{{ task.due_date }}</span>
            </div>
            <div class="task-actions">
              <button v-if="task.status !== 'todo'" type="button" @click="kanban.updateTaskStatus(task, 'todo')">A fazer</button>
              <button v-if="task.status !== 'in_progress'" type="button" @click="kanban.updateTaskStatus(task, 'in_progress')">Andamento</button>
              <button v-if="task.status !== 'done'" type="button" @click="kanban.markDone(task)">Concluir</button>
              <button class="danger" type="button" @click="kanban.deleteTask(task)">Excluir</button>
            </div>
          </article>
        </section>
      </div>
    </section>
  </main>
</template>
