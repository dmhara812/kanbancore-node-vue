# KanbanCore — Node.js + Vue.js

KanbanCore é uma aplicação full stack para gerenciamento de projetos e tarefas em formato Kanban. O projeto foi desenvolvido como uma migração e evolução de uma API originalmente construída em Python/FastAPI para uma stack baseada em Node.js, Express, TypeScript, Prisma, PostgreSQL e Vue.js.

O objetivo principal deste projeto foi aplicar, de forma prática, conceitos essenciais de backend em Node.js e frontend em Vue.js, mantendo uma comparação direta com conhecimentos prévios em Python. A aplicação contempla autenticação, controle de usuário logado, CRUD de projetos, CRUD de tarefas, validação de dados, regras de negócio e integração completa entre frontend e backend via API REST.

---

## Objetivos do projeto

- Migrar a lógica principal de uma API em Python/FastAPI para Node.js.
- Criar uma API REST estruturada com Express e TypeScript.
- Aplicar validação de entrada com Zod.
- Utilizar Prisma como ORM para comunicação com PostgreSQL.
- Implementar autenticação com JWT.
- Criar um frontend em Vue.js consumindo a API Node.js.
- Utilizar Pinia para estado global e Vue Router para navegação.
- Organizar o projeto com separação clara entre rotas, controllers, services, repositories e views.
- Registrar uma evolução do projeto por branches e commits semânticos para fins de portfólio.

---

## Tecnologias utilizadas

### Backend

- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL
- Zod
- JWT
- bcryptjs
- Docker Compose

### Frontend

- Vue 3
- Vite
- TypeScript
- Pinia
- Vue Router
- Axios
- CSS puro

---

## Funcionalidades

### Autenticação

- Cadastro de usuário.
- Login com e-mail e senha.
- Geração de access token e refresh token.
- Proteção de rotas privadas com Bearer Token.
- Recuperação dos dados do usuário autenticado.

### Projetos

- Criação de projetos.
- Listagem de projetos do usuário logado.
- Busca de projeto por ID.
- Atualização de projeto.
- Arquivamento de projeto.
- Exclusão de projeto.

### Tarefas

- Criação de tarefas vinculadas a um projeto.
- Listagem de tarefas por usuário e por projeto.
- Atualização de status da tarefa.
- Marcação de tarefa como concluída.
- Exclusão de tarefa.
- Filtro por status, prioridade e data.

### Regras de negócio

- Um usuário só acessa seus próprios projetos e tarefas.
- Não é permitido criar tarefa em projeto arquivado.
- Tarefas pertencem obrigatoriamente a um projeto existente do usuário autenticado.
- E-mails duplicados não são permitidos no cadastro.
- Senhas são armazenadas com hash.

---

## Estrutura do projeto

```text
kanbancore-node-vue/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── config/
│   │   │   ├── env.ts
│   │   │   └── prisma.ts
│   │   ├── middlewares/
│   │   │   ├── auth.ts
│   │   │   ├── error-handler.ts
│   │   │   └── validate.ts
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── projects/
│   │   │   └── tasks/
│   │   ├── shared/
│   │   ├── utils/
│   │   ├── app.ts
│   │   ├── routes.ts
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── stores/
│   │   │   ├── auth.ts
│   │   │   └── kanban.ts
│   │   ├── views/
│   │   │   ├── LoginView.vue
│   │   │   ├── RegisterView.vue
│   │   │   └── DashboardView.vue
│   │   ├── App.vue
│   │   ├── main.ts
│   │   ├── router.ts
│   │   ├── styles.css
│   │   └── types.ts
│   ├── package.json
│   └── vite.config.ts
│
├── docker-compose.yml
└── README.md
```

---

## Arquitetura do backend

O backend foi organizado em módulos. Cada domínio da aplicação possui arquivos separados para rota, controller, service, repository e schema.

```text
modules/auth/
├── auth.routes.ts
├── auth.controller.ts
├── auth.service.ts
└── auth.schemas.ts
```

Essa separação evita concentrar toda a lógica em um único arquivo. A responsabilidade de cada camada fica mais clara:

| Camada | Responsabilidade |
|---|---|
| routes | Define os endpoints da API |
| controller | Recebe a requisição e devolve a resposta HTTP |
| service | Contém a regra de negócio |
| repository | Centraliza acesso ao banco de dados |
| schemas | Valida entrada de dados com Zod |
| middleware | Executa validações comuns, autenticação e tratamento de erros |

### Paralelo com Python/FastAPI

No FastAPI, é comum definir rotas com decorators, por exemplo `@router.post(...)`. No Express, as rotas são registradas com métodos como `router.post(...)`, `router.get(...)`, `router.patch(...)` e `router.delete(...)`.

A validação automática que no FastAPI geralmente é feita com Pydantic foi substituída por Zod no Node.js. O Prisma assumiu o papel de ORM, semelhante ao uso de SQLAlchemy ou SQLModel em projetos Python.

---

## Autenticação

A autenticação utiliza JWT. Após o login, o backend retorna tokens para o frontend. O frontend salva esses tokens no `localStorage` e envia o `access_token` nas próximas requisições usando o cabeçalho Authorization.

```text
Authorization: Bearer token_aqui
```

No backend, o middleware `requireAuth` verifica se o token existe, valida o JWT e carrega o usuário no objeto da requisição.

Fluxo simplificado:

```text
Usuário faz login
        ↓
Backend valida senha
        ↓
Backend gera JWT
        ↓
Frontend salva token
        ↓
Axios envia token nas próximas chamadas
        ↓
Backend libera acesso às rotas privadas
```

---

## Regras de negócio implementadas

A regra mais importante do projeto está na criação de tarefas. Antes de criar uma tarefa, o backend verifica se o projeto existe, se pertence ao usuário autenticado e se não está arquivado.

```ts
if (project.status === 'archived') {
  throw new BadRequestError('Cannot create tasks in archived projects');
}
```

Essa regra foi validada por uma rotina de teste via PowerShell, na qual uma tarefa é criada normalmente em um projeto ativo, o projeto é arquivado e uma nova tentativa de criação de tarefa retorna erro 400, comportamento esperado pela aplicação.

---

## Arquitetura do frontend

O frontend foi desenvolvido em Vue 3 com Vite. A aplicação possui telas para login, cadastro e dashboard Kanban.

### Principais partes

| Arquivo | Função |
|---|---|
| `main.ts` | Inicializa Vue, Pinia e Router |
| `router.ts` | Define rotas e proteção de páginas autenticadas |
| `services/api.ts` | Configura Axios para falar com o backend |
| `stores/auth.ts` | Gerencia login, logout, token e usuário |
| `stores/kanban.ts` | Gerencia projetos e tarefas |
| `DashboardView.vue` | Tela principal do Kanban |

---

## Como o Vue.js se integra com o backend Node.js

O Vue não acessa o banco diretamente. Ele se comunica com o backend por meio de requisições HTTP usando Axios. O backend, por sua vez, valida as regras da aplicação e acessa o PostgreSQL por meio do Prisma.

```text
Vue.js
  ↓ Axios / HTTP
Node.js + Express
  ↓ Prisma ORM
PostgreSQL
```

Exemplo real do projeto:

```ts
await api.post('/tasks', {
  project_id: selectedProjectId,
  title: taskTitle,
  description: taskDescription,
  priority: taskPriority,
  due_date: taskDueDate,
});
```

Essa chamada sai do frontend e chega ao endpoint do backend:

```text
POST /api/v1/tasks
```

O backend valida o corpo da requisição com Zod, verifica o usuário autenticado, aplica as regras de negócio e salva a tarefa no banco de dados.

---

## Endpoints principais da API

### Health check

```http
GET /api/v1/health
```

### Autenticação

```http
POST /api/v1/auth/register
POST /api/v1/auth/login
GET  /api/v1/auth/me
```

### Projetos

```http
GET    /api/v1/projects
POST   /api/v1/projects
GET    /api/v1/projects/:projectId
PATCH  /api/v1/projects/:projectId
PATCH  /api/v1/projects/:projectId/archive
DELETE /api/v1/projects/:projectId
```

### Tarefas

```http
GET    /api/v1/tasks
POST   /api/v1/tasks
GET    /api/v1/tasks/:taskId
PATCH  /api/v1/tasks/:taskId
PATCH  /api/v1/tasks/:taskId/done
DELETE /api/v1/tasks/:taskId
```

---

## Como rodar o projeto

### Pré-requisitos

- Node.js instalado
- Docker Desktop instalado
- Git instalado
- npm instalado

### 1. Clonar o repositório

```bash
git clone https://github.com/seu-usuario/kanbancore-node-vue.git
cd kanbancore-node-vue
```

### 2. Subir o PostgreSQL

```bash
docker compose up -d db
```

### 3. Rodar o backend

```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

Backend disponível em:

```text
http://localhost:8000
```

### 4. Rodar o frontend

Em outro terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend disponível em:

```text
http://localhost:5173
```

---

## Variáveis de ambiente

### Backend

Arquivo: `backend/.env`

```env
APP_NAME="KanbanCore API"
APP_ENV="local"
PORT=8000
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/projects_api?schema=public"
JWT_SECRET_KEY="change-me-super-secret"
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7
CORS_ORIGINS="http://localhost:5173"
```

### Frontend

Arquivo: `frontend/.env`

```env
VITE_API_URL="http://localhost:8000/api/v1"
```

---

## Rotina rápida de validação

Após subir backend e frontend, é possível validar o fluxo completo:

1. Criar uma conta.
2. Fazer login.
3. Criar um projeto.
4. Criar tarefas.
5. Mover tarefa para “em andamento”.
6. Concluir tarefa.
7. Arquivar projeto.
8. Confirmar que a API bloqueia criação de tarefa em projeto arquivado.

---

## Estratégia de branches utilizada no portfólio

A ideia foi separar a evolução do projeto em branches temáticas:

```text
main
├── feature/backend-auth
├── feature/backend-business-rules
├── feature/frontend-vue
└── docs/readme
```

Essa organização permite demonstrar melhor a evolução técnica do projeto:

- `feature/backend-auth`: estrutura da API, autenticação, JWT, middlewares e validações iniciais.
- `feature/backend-business-rules`: projetos, tarefas, Prisma, regras de negócio e validações de domínio.
- `feature/frontend-vue`: interface com Vue, rotas, stores, chamadas HTTP e dashboard Kanban.
- `docs/readme`: documentação final do projeto.

---

## O que aprendi/desenvolvi neste projeto

- Como estruturar uma API Node.js com Express e TypeScript.
- Como migrar conceitos de Python/FastAPI para Node.js.
- Como substituir Pydantic por Zod na validação de dados.
- Como utilizar Prisma para modelagem e acesso ao banco.
- Como proteger rotas com JWT.
- Como separar controller, service e repository.
- Como construir um frontend Vue integrado ao backend.
- Como usar Pinia para estado global.
- Como configurar Axios com Bearer Token.
- Como organizar branches e commits para um projeto de portfólio.

---

## Melhorias futuras

- Adicionar Swagger/OpenAPI ao backend Express.
- Criar testes automatizados com Vitest ou Jest.
- Criar testes de integração para autenticação, projetos e tarefas.
- Melhorar responsividade do dashboard.
- Adicionar drag and drop entre colunas Kanban.
- Implementar refresh token completo.
- Criar deploy do backend e frontend.
- Adicionar pipeline de CI com GitHub Actions.

---

## Status do projeto

Projeto funcional em ambiente local, com backend, frontend e banco de dados integrados.
