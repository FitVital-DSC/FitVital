# Evidência — F03 GREEN

**Data:** 2026-12-01

## Implementação

`src/api/apiClient.ts` expõe `getApiUrl()` e lê `import.meta.env.VITE_API_URL`, com string vazia como fallback.

O `.env.example` já registra `VITE_API_URL=http://localhost:3000`.

## Verificações

- `pnpm test`: 2 arquivos e 7 testes passaram.
- `pnpm build`: código de saída `0`.
- `pnpm lint`: código de saída `0`.
- `pnpm install --frozen-lockfile`: código de saída `0`.

## Mutação

O módulo foi alterado propositalmente para retornar `http://localhost:3000`.

Resultado: o teste falhou com:

- esperado: `http://api.exemplo.test:4000`
- recebido: `http://localhost:3000`

A implementação foi restaurada e os 7 testes passaram novamente.

## Refatoração

Não houve refatoração separada.
