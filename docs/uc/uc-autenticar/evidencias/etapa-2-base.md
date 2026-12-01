# Evidência — Etapa 2, base do projeto

**Data:** 2026-12-01

## Ambiente

- Node.js: `v24.14.1`
- npm: `11.11.0`
- pnpm: `12.9.1`
- create-vite: `9.4.0`
- React: `19.3.1`
- React DOM: `19.3.1`
- Vite: `8.4.0`
- TypeScript: `7.0.2`
- Oxlint: `1.96.0`

## Execução

### Criação

Comando: `pnpm create vite@latest fitvital-frontend -- --template react-ts`

Resultado: projeto criado com sucesso.

### Instalação

Comando inicial: `pnpm install --frozen-lockfile`

Código de saída: `1`

Resultado: o lockfile ainda não existia. Não foi um defeito da aplicação.

Comando correto: `pnpm install`

Código de saída: `0`

Resultado: lockfile criado e dependências instaladas.

Comando final: `pnpm install --frozen-lockfile`

Código de saída: `0`

Resultado: instalação reproduzível confirmada pelo lockfile.

### Build

Comando: `pnpm build`

Código de saída: `0`

Resultado: build Vite concluído, 20 módulos transformados e `dist/` gerado.

### Lint

Comando: `pnpm lint`

Código de saída: `0`

Resultado: nenhuma falha reportada.

### Servidor

Comando: `pnpm dev -- --host 127.0.0.1 --port 5173`

Resultado: Vite respondeu em `http://127.0.0.1:5173/`.

Comando de conferência: `curl.exe -i http://127.0.0.1:5173/`

Código de saída: `0`

Resultado real: `HTTP/1.1 200 OK`, título `FitVital` e `<html lang="pt-BR">`.

Após a solicitação de ajustes, os exemplos visuais do Vite foram removidos.
O componente inicial passou a mostrar somente `FitVital`, sem criar telas ou regras do UC.
Após a limpeza:

- `pnpm build`: código de saída `0`.
- `pnpm lint`: código de saída `0`.
- `pnpm install --frozen-lockfile`: código de saída `0`.
- Servidor em `http://127.0.0.1:5173/`: `HTTP/1.1 200 OK`.

## Ambiente

- `.env` está ignorado pelo Git.
- `.env.example` existe em `fitvital-frontend/.env.example`.
- O exemplo usa a porta real documentada pelo backend: `http://localhost:3000`.
- `.env` e `.env.example` não contêm segredo real.
