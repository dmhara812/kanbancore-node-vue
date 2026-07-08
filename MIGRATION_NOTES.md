# Notas da migração FastAPI -> Node.js + Vue.js

## O que foi portado

- Estrutura de API em camadas: routes/controllers, services, repositories e middlewares.
- Autenticação com JWT, access token e refresh token.
- Hash de senha com bcrypt.
- Usuários, projetos e tarefas.
- Ownership: projetos e tarefas sempre filtrados pelo usuário autenticado.
- Paginação e filtros em projetos e tarefas.
- Regra de negócio: não criar tarefa em projeto arquivado.
- Respostas no mesmo padrão snake_case do backend Python original.

## Rotas equivalentes

| FastAPI original | Node.js migrado | Observação |
|---|---|---|
| GET /api/v1/health | GET /api/v1/health | Mantida |
| POST /api/v1/auth/register | POST /api/v1/auth/register | Mantida |
| POST /api/v1/auth/login | POST /api/v1/auth/login | Aceita `username/password` via form, como no Swagger/FastAPI, e também `email/password` via JSON |
| GET /api/v1/auth/me | GET /api/v1/auth/me | Mantida |
| POST /api/v1/projects | POST /api/v1/projects | Mantida |
| GET /api/v1/projects | GET /api/v1/projects | Paginação, status e search |
| GET /api/v1/projects/:projectId | GET /api/v1/projects/:projectId | Mantida |
| PATCH /api/v1/projects/:projectId | PATCH /api/v1/projects/:projectId | Mantida |
| PATCH /api/v1/projects/:projectId/archive | PATCH /api/v1/projects/:projectId/archive | Mantida |
| DELETE /api/v1/projects/:projectId | DELETE /api/v1/projects/:projectId | Mantida |
| POST /api/v1/tasks | POST /api/v1/tasks | Mantida |
| GET /api/v1/tasks | GET /api/v1/tasks | Paginação, project_id, status, priority, due_before e search |
| GET /api/v1/tasks/:taskId | GET /api/v1/tasks/:taskId | Mantida |
| PATCH /api/v1/tasks/:taskId | PATCH /api/v1/tasks/:taskId | Mantida |
| PATCH /api/v1/tasks/:taskId/done | PATCH /api/v1/tasks/:taskId/done | Mantida |
| DELETE /api/v1/tasks/:taskId | DELETE /api/v1/tasks/:taskId | Mantida |

## Banco de dados

O modelo foi refeito em Prisma mantendo as tabelas principais:

- users
- projects
- tasks

Enums:

- ProjectStatus: active, archived
- TaskStatus: todo, in_progress, done
- TaskPriority: low, medium, high

## Próximos passos recomendados

1. Rodar `npm install` no backend e no frontend.
2. Rodar `npx prisma migrate dev` no backend.
3. Testar o fluxo: registro, login, criação de projeto e criação de tarefa.
4. Ajustar os detalhes visuais do frontend.
5. Recriar testes automatizados em Jest/Vitest/Supertest ou manter testes manuais por enquanto, se o prazo estiver curto.
