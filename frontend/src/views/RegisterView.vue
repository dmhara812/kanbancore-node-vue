<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const auth = useAuthStore();
const name = ref('');
const email = ref('');
const password = ref('');
const error = ref('');
const loading = ref(false);

async function submit() {
  error.value = '';
  loading.value = true;

  try {
    await auth.register({ name: name.value, email: email.value, password: password.value });
    router.push('/dashboard');
  } catch {
    error.value = 'Não foi possível criar a conta. Verifique os dados informados.';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <main class="auth-page">
    <form class="card auth-card" @submit.prevent="submit">
      <p class="eyebrow">KanbanCore</p>
      <h1>Criar conta</h1>
      <p class="muted">Cadastre-se para organizar projetos e tarefas.</p>

      <label>
        Nome
        <input v-model="name" type="text" autocomplete="name" required />
      </label>

      <label>
        E-mail
        <input v-model="email" type="email" autocomplete="email" required />
      </label>

      <label>
        Senha
        <input v-model="password" type="password" minlength="8" autocomplete="new-password" required />
      </label>

      <p v-if="error" class="error">{{ error }}</p>

      <button :disabled="loading" type="submit">
        {{ loading ? 'Criando...' : 'Criar conta' }}
      </button>

      <p class="muted center">
        Já tem conta?
        <RouterLink to="/login">Entrar</RouterLink>
      </p>
    </form>
  </main>
</template>
