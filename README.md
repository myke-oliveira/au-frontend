# AU Frontend

Frontend do desafio AU, construído com Next.js (App Router), React, TypeScript e Tailwind CSS.

O projeto possui três áreas principais:
- Board Kanban
- Criação de novo card
- Dashboard com indicadores e gráficos

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- TanStack React Query
- Chart.js / react-chartjs-2

## Pré-requisitos

- Node.js `>= 20.9.0`
- npm (recomendado, pois o projeto usa `package-lock.json`)
- Backend da API acessível na URL configurada em `NEXT_PUBLIC_API_URL` (padrão recomendado: `http://localhost:3001`)

## Como executar localmente (desenvolvimento)

1. Instale as dependências:

```bash
npm install
```

2. Na raiz do projeto, crie o arquivo `.env` com a URL base da API (sem barra no final):

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
```

3. Garanta que o backend esteja rodando e acessível nessa URL.

4. Inicie o frontend em modo de desenvolvimento:

```bash
npm run dev
```

5. Acesse no navegador:

```text
http://localhost:3000
```

## Scripts disponíveis

- `npm run dev`: inicia o servidor Next.js em modo de desenvolvimento.
- `npm run build`: gera o build de produção.
- `npm run start`: inicia a aplicação com o build de produção.
- `npm run lint`: executa o ESLint.

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
|----------|-------------|-----------|
| `NEXT_PUBLIC_API_URL` | Sim | URL base do backend (ex.: `http://localhost:3001`). Usada em `board`, `new-card` e `dashboard` para montar as rotas (`/tasks`, `/tasks/kanban`, etc.). |

Como o prefixo é `NEXT_PUBLIC_`, o valor fica disponível no cliente e é fixado no **build** em produção. Depois de alterar `.env`, reinicie o `npm run dev` ou gere um novo build.

Não commite segredos em `.env`: o repositório ignora `.env*` (exceto `.env.example`, se existir).

## Endpoints esperados do backend

Para o fluxo completo funcionar em desenvolvimento, o frontend consome (em relação a `NEXT_PUBLIC_API_URL`):

- `GET /tasks/kanban`
- `POST /tasks`
- `PATCH /tasks/:id` (movimentação de tarefas no board)
- `GET /tasks/dashboard`
- `GET /tasks/history`

## Resolução de problemas

- Erro de carregamento no board/dashboard:
  - confira `NEXT_PUBLIC_API_URL` no `.env` e se a API responde nessa base.
- `undefined` na URL das requisições:
  - defina `NEXT_PUBLIC_API_URL` e reinicie o servidor de desenvolvimento.
- Falha ao criar card:
  - confirme se o endpoint `POST /tasks` existe e aceita JSON.
- Problemas de instalação:
  - valide a versão do Node (`node -v`) e use Node `>= 20.9.0`.
- Porta do frontend ocupada:
  - o Next pode sugerir outra porta automaticamente; use a URL exibida no terminal.
