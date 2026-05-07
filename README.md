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
- Backend da API rodando localmente em `http://localhost:3001`

## Como executar localmente (desenvolvimento)

1. Instale as dependências:

```bash
npm install
```

2. Garanta que o backend esteja rodando na porta `3001`.

3. Inicie o frontend em modo de desenvolvimento:

```bash
npm run dev
```

4. Acesse no navegador:

```text
http://localhost:3000
```

## Scripts disponíveis

- `npm run dev`: inicia o servidor Next.js em modo de desenvolvimento.
- `npm run build`: gera o build de produção.
- `npm run start`: inicia a aplicação com o build de produção.
- `npm run lint`: executa o ESLint.

## Variáveis de ambiente

Atualmente, este frontend **não exige variáveis de ambiente obrigatórias** para funcionar.

Importante: as chamadas para a API estão hardcoded para `http://localhost:3001` no código das páginas principais (`board`, `new-card` e `dashboard`).  
Se o backend estiver em outra URL/porta, as requisições irão falhar.

## Endpoints esperados do backend

Para o fluxo completo funcionar em desenvolvimento, o frontend consome:

- `GET /tasks/kanban`
- `POST /tasks`
- `GET /tasks/dashboard`
- `GET /tasks/history`

Base URL esperada: `http://localhost:3001`

## Resolução de problemas

- Erro de carregamento no board/dashboard:
  - verifique se a API está no ar em `http://localhost:3001`.
- Falha ao criar card:
  - confirme se o endpoint `POST /tasks` existe e aceita JSON.
- Problemas de instalação:
  - valide a versão do Node (`node -v`) e use Node `>= 20.9.0`.
- Porta do frontend ocupada:
  - o Next pode sugerir outra porta automaticamente; use a URL exibida no terminal.
