import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { api } from '../services/api';
import type { User } from '../types';

export const useAuthStore = defineStore('auth', () => {
  const accessToken = ref(localStorage.getItem('access_token'));
  const refreshToken = ref(localStorage.getItem('refresh_token'));
  const user = ref<User | null>(null);

  const isAuthenticated = computed(() => Boolean(accessToken.value));

  async function register(payload: { name: string; email: string; password: string }) {
    await api.post('/auth/register', payload);
    await login({ email: payload.email, password: payload.password });
  }

  async function login(payload: { email: string; password: string }) {
    const form = new URLSearchParams();
    form.append('username', payload.email);
    form.append('password', payload.password);

    const response = await api.post('/auth/login', form, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });

    accessToken.value = response.data.access_token;
    refreshToken.value = response.data.refresh_token;
    localStorage.setItem('access_token', accessToken.value ?? '');
    localStorage.setItem('refresh_token', refreshToken.value ?? '');

    await fetchMe();
  }

  async function fetchMe() {
    if (!accessToken.value) return;

    const response = await api.get('/auth/me');
    user.value = response.data.user;
  }

  function logout() {
    accessToken.value = null;
    refreshToken.value = null;
    user.value = null;
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  }

  return { accessToken, refreshToken, user, isAuthenticated, register, login, fetchMe, logout };
});
